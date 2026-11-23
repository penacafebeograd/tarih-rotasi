import React, {useMemo} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {useAnimatedStyle, useSharedValue} from 'react-native-reanimated';
import {childrenOf, rulerById} from './dynasty';
import {usePreferences} from './preferences';

const cardWidth = 142;
const cardHeight = 166;
const columnStep = 196;
const rowStep = 204;
const margin = 32;

function layoutTree() {
  const nodes = new Map();
  let nextLeaf = 0;
  let maxGeneration = 0;
  function visit(ruler, generation) {
    maxGeneration = Math.max(maxGeneration, generation);
    const children = childrenOf(ruler.id).map(child => visit(child, generation + 1));
    const row = children.length
      ? (children[0].row + children.at(-1).row) / 2
      : nextLeaf++;
    const node = {ruler, children, row, x: margin + generation * columnStep, y: margin + row * rowStep};
    nodes.set(ruler.id, node);
    return node;
  }
  visit(rulerById.get(1), 0);
  return {
    nodes, width: margin * 2 + maxGeneration * columnStep + cardWidth,
    height: margin * 2 + (nextLeaf - 1) * rowStep + cardHeight,
  };
}

const tree = layoutTree();
const treeWidth = tree.width;
const treeHeight = tree.height;

function constrain(x, y, scale, viewport) {
  'worklet';
  const padding = 36;
  const width = treeWidth * scale;
  const height = treeHeight * scale;
  return {
    x: width < viewport.width
      ? (viewport.width - width) / 2
      : Math.min(padding, Math.max(viewport.width - width - padding, x)),
    y: height < viewport.height
      ? (viewport.height - height) / 2
      : Math.min(padding, Math.max(viewport.height - height - padding, y)),
    scale,
  };
}

function fitScale(viewport) {
  'worklet';
  return Math.min(viewport.width / treeWidth, viewport.height / treeHeight) * 0.96;
}

function zoomAt(camera, nextScale, x, y, viewport) {
  'worklet';
  const scale = Math.max(fitScale(viewport), Math.min(2.2, nextScale));
  const ratio = scale / camera.scale;
  return constrain(x - (x - camera.x) * ratio, y - (y - camera.y) * ratio, scale, viewport);
}

function centerOn(node, viewport, showChildren = false) {
  const scale = showChildren
    ? Math.min(0.9, Math.max(0.39, (viewport.height - 44) / (rowStep * 3 + cardHeight)))
    : viewport.width >= 600 ? 0.92 : 0.73;
  const focusX = node.x + cardWidth / 2 + (showChildren ? columnStep / 2 : 0);
  return constrain(viewport.width / 2 - focusX * scale,
    viewport.height / 2 - (node.y + cardHeight / 2) * scale, scale, viewport);
}

function Lines({node, styles}) {
  if (!node.children.length) return null;
  const trunk = node.x + cardWidth + (columnStep - cardWidth) / 2;
  const center = node.y + cardHeight / 2;
  const top = node.children[0].y + cardHeight / 2;
  const bottom = node.children.at(-1).y + cardHeight / 2;
  return <>
    <View style={[styles.line, {left: node.x + cardWidth - 1, top: center, width: trunk - node.x - cardWidth + 2, height: 3}]}/>
    {!!(bottom - top) && <View style={[styles.line, {left: trunk, top, width: 3, height: bottom - top + 3}]}/>}
    {node.children.map(child => <View key={child.ruler.id}
      style={[styles.line, {left: trunk, top: child.y + cardHeight / 2, width: child.x - trunk + 1, height: 3}]}/>)}
  </>;
}

function TreeNode({node, onOpenRuler, onOpenPortrait, styles, t}) {
  const {ruler} = node;
  return <View style={[styles.node, {left: node.x, top: node.y}]}>
    <Pressable accessibilityRole="link" accessibilityLabel={ruler.name + ' ' + t('portre kaynağı')}
      onPress={() => onOpenPortrait(ruler.portrait.url)} style={styles.picture}>
      <Image source={ruler.portrait.thumb} style={styles.image}
        resizeMode={ruler.portrait.thumb === ruler.portrait.image ? 'contain' : 'cover'} accessible={false}/>
      <Text style={styles.external} accessible={false}>↗</Text>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel={ruler.name + ' ' + t('bilgileri')}
      onPress={() => onOpenRuler(ruler)} style={styles.bio}>
      <Text style={styles.name} numberOfLines={2}>{ruler.name}</Text>
      <Text style={styles.reign} numberOfLines={2}>{ruler.reign}</Text>
    </Pressable>
  </View>;
}

const nodes = [...tree.nodes.values()];
const jumps = [[2, 'Kuruluş'], [31, 'Dallanan kollar'], [34, 'Son dönem']];

export function FamilyTree({camera, onOpenRuler, onOpenPortrait}) {
  const {colors, t} = usePreferences();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const viewport = useSharedValue({width: 0, height: 0});
  const panOrigin = useSharedValue(null);
  const pinchOrigin = useSharedValue(null);
  const pinchFocal = useSharedValue(null);

  const onLayout = ({nativeEvent: {layout}}) => {
    const bounds = {width: layout.width, height: layout.height};
    viewport.value = bounds;
    camera.value = camera.value
      ? constrain(camera.value.x, camera.value.y, camera.value.scale, bounds)
      : centerOn(tree.nodes.get(31), bounds, true);
  };

  const pan = Gesture.Pan().minDistance(7).maxPointers(1)
    .onStart(() => {panOrigin.value = camera.value;})
    .onUpdate(event => {
      if (!panOrigin.value || pinchOrigin.value) return;
      const start = panOrigin.value;
      camera.value = constrain(start.x + event.translationX, start.y + event.translationY, start.scale, viewport.value);
    })
    .onFinalize(() => {panOrigin.value = null;});
  const pinch = Gesture.Pinch()
    .onStart(event => {
      pinchOrigin.value = camera.value;
      pinchFocal.value = {x: event.focalX, y: event.focalY};
    })
    .onUpdate(event => {
      if (!pinchOrigin.value || !pinchFocal.value) return;
      const start = pinchOrigin.value;
      const focal = pinchFocal.value;
      const scale = Math.max(fitScale(viewport.value), Math.min(2.2, start.scale * event.scale));
      const ratio = scale / start.scale;
      camera.value = constrain(event.focalX - (focal.x - start.x) * ratio,
        event.focalY - (focal.y - start.y) * ratio, scale, viewport.value);
    })
    .onFinalize(() => {
      pinchOrigin.value = null;
      pinchFocal.value = null;
      panOrigin.value = null;
    });

  const scene = useAnimatedStyle(() => {
    const position = camera.value;
    return {
      opacity: position ? 1 : 0,
      transform: [{translateX: position?.x ?? 0}, {translateY: position?.y ?? 0}, {scale: position?.scale ?? 1}],
    };
  });

  const zoom = factor => {
    const bounds = viewport.value;
    if (!camera.value || !bounds.width) return;
    camera.value = zoomAt(camera.value, camera.value.scale * factor, bounds.width / 2, bounds.height / 2, bounds);
  };
  const fit = () => {
    const bounds = viewport.value;
    if (!bounds.width) return;
    camera.value = constrain(0, 0, fitScale(bounds), bounds);
  };
  const jump = id => {
    if (viewport.value.width) camera.value = centerOn(tree.nodes.get(id), viewport.value, id === 31);
  };

  return <View style={styles.shell}>
    <View style={styles.tools}>
      <Tool styles={styles} label={t('Uzaklaştır')} text="−" onPress={() => zoom(0.76)}/>
      <Tool styles={styles} label={t('Yakınlaştır')} text="+" onPress={() => zoom(1.32)}/>
      <Tool styles={styles} label={t('Tüm ağacı göster')} text={t('Tümünü gör')} onPress={fit}/>
    </View>
    <GestureDetector gesture={Gesture.Simultaneous(pan, pinch)} touchAction="none" userSelect="none">
      <View testID="family-tree-viewport" style={styles.viewport} onLayout={onLayout} collapsable={false}>
        <Animated.View testID="family-tree-canvas" style={[styles.canvas, scene]}>
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            {nodes.map(node => <Lines key={node.ruler.id} node={node} styles={styles}/>)}
          </View>
          {nodes.map(node => <TreeNode key={node.ruler.id} node={node} styles={styles} t={t}
            onOpenRuler={onOpenRuler} onOpenPortrait={onOpenPortrait}/>)}
        </Animated.View>
      </View>
    </GestureDetector>
    <View style={styles.jumps}>
      {jumps.map(([id, label]) => <Tool key={id} styles={styles} label={t(label)} text={t(label)} onPress={() => jump(id)}/>)}
    </View>
  </View>;
}

function Tool({label, text, onPress, styles}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.tool}>
    <Text style={styles.toolText}>{text}</Text>
  </Pressable>;
}

const makeStyles = colors => StyleSheet.create({
  shell: {flex: 1, backgroundColor: colors.canvas},
  viewport: {flex: 1, overflow: 'hidden'},
  canvas: {position: 'absolute', width: treeWidth, height: treeHeight, left: 0, top: 0, transformOrigin: 'top left'},
  line: {position: 'absolute', backgroundColor: colors.canvasLine},
  node: {position: 'absolute', width: cardWidth, height: cardHeight, backgroundColor: colors.surface,
    borderRadius: 13, borderWidth: 2, borderColor: colors.canvasLine, overflow: 'hidden'},
  picture: {width: '100%', height: 91, alignItems: 'center', backgroundColor: colors.photo, overflow: 'hidden'},
  image: {width: 98, height: '100%'},
  external: {position: 'absolute', right: 6, top: 5, color: colors.onSolid, fontSize: 16, fontWeight: '700',
    backgroundColor: colors.solid, borderRadius: 6, paddingHorizontal: 4},
  bio: {flex: 1, justifyContent: 'center', paddingHorizontal: 7, gap: 4},
  name: {fontSize: 14, fontWeight: '800', color: colors.ink},
  reign: {fontSize: 11, color: colors.muted, fontWeight: '600'},
  tools: {flexDirection: 'row', justifyContent: 'flex-end', gap: 5, paddingHorizontal: 10, paddingTop: 6},
  jumps: {flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 5, padding: 6, backgroundColor: colors.canvas},
  tool: {minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 9,
    backgroundColor: colors.surface, borderRadius: 10, borderColor: colors.line, borderWidth: 1},
  toolText: {color: colors.green, fontSize: 13, fontWeight: '700', textAlign: 'center'},
});
