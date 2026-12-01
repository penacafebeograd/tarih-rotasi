import React, {useMemo} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {useAnimatedStyle, useSharedValue} from 'react-native-reanimated';
import {sultans} from './dynasty';
import {usePreferences} from './preferences';

const cardWidth = 142;
const cardHeight = 166;
const columnStep = 196;
const rowStep = 204;
const margin = 32;

function layoutTree(rulers, rootId) {
  const rulersById = new Map(rulers.map(ruler => [ruler.id, ruler]));
  const childrenByParent = new Map();
  for (const ruler of rulers) {
    const siblings = childrenByParent.get(ruler.parentId) ?? [];
    siblings.push(ruler);
    childrenByParent.set(ruler.parentId, siblings);
  }
  const nodes = new Map();
  let nextLeaf = 0;
  let maxGeneration = 0;
  function visit(ruler, generation) {
    maxGeneration = Math.max(maxGeneration, generation);
    const children = (childrenByParent.get(ruler.id) ?? []).map(child => visit(child, generation + 1));
    const row = children.length
      ? (children[0].row + children.at(-1).row) / 2
      : nextLeaf++;
    const node = {ruler, children, row, x: margin + row * columnStep, y: margin + generation * rowStep};
    nodes.set(ruler.id, node);
    return node;
  }
  visit(rulersById.get(rootId), 0);
  return {
    nodes, width: margin * 2 + (nextLeaf - 1) * columnStep + cardWidth,
    height: margin * 2 + maxGeneration * rowStep + cardHeight,
  };
}

function constrain(x, y, scale, viewport, dimensions) {
  'worklet';
  const padding = 36;
  const width = dimensions.width * scale;
  const height = dimensions.height * scale;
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

function fitScale(viewport, dimensions) {
  'worklet';
  return Math.min(viewport.width / dimensions.width, viewport.height / dimensions.height) * 0.96;
}

function zoomAt(camera, nextScale, x, y, viewport, dimensions) {
  'worklet';
  const scale = Math.max(fitScale(viewport, dimensions), Math.min(2.2, nextScale));
  const ratio = scale / camera.scale;
  return constrain(x - (x - camera.x) * ratio, y - (y - camera.y) * ratio, scale, viewport, dimensions);
}

function centerOn(node, viewport, dimensions, showChildren = false) {
  const scale = showChildren
    ? Math.min(0.9, Math.max(0.39, (viewport.width - 44) / (columnStep * 3 + cardWidth)))
    : viewport.width >= 600 ? 0.92 : 0.73;
  const focusX = node.x + cardWidth / 2;
  const focusY = node.y + cardHeight / 2 + (showChildren ? rowStep / 2 : 0);
  return constrain(viewport.width / 2 - focusX * scale,
    viewport.height / 2 - focusY * scale, scale, viewport, dimensions);
}

function Lines({node, styles}) {
  if (!node.children.length) return null;
  const bottom = node.y + cardHeight;
  const trunk = bottom + (rowStep - cardHeight) / 2;
  const center = node.x + cardWidth / 2;
  const left = node.children[0].x + cardWidth / 2;
  const right = node.children.at(-1).x + cardWidth / 2;
  return <>
    <View style={[styles.line, {left: center, top: bottom - 1, width: 3, height: trunk - bottom + 2}]}/>
    <View style={[styles.line, {left, top: trunk, width: right - left + 3, height: 3}]}/>
    {node.children.map(child => <View key={child.ruler.id}
      style={[styles.line, {left: child.x + cardWidth / 2, top: trunk, width: 3, height: child.y - trunk + 1}]}/>)}
  </>;
}

function TreeNode({node, onOpenRuler, styles, t}) {
  const {ruler} = node;
  return <Pressable style={[styles.node, {left: node.x, top: node.y}]}
    accessibilityRole="button" accessibilityLabel={ruler.name + ' ' + t('bilgileri')}
    onPress={() => onOpenRuler(ruler)}>
    {ruler.portrait && <View style={styles.picture}>
      <Image source={ruler.portrait.thumb} style={styles.image}
        resizeMode={ruler.portrait.thumb === ruler.portrait.image ? 'contain' : 'cover'} accessible={false}/>
    </View>}
    <View style={styles.bio}>
      <Text style={styles.name} numberOfLines={2}>{ruler.name}</Text>
      <Text style={styles.reign} numberOfLines={2}>{ruler.reign}</Text>
    </View>
  </Pressable>;
}

const ottomanJumps = [[2, 'Kuruluş'], [31, 'Dallanan kollar'], [34, 'Son dönem']];

export function FamilyTree({camera, onOpenRuler, rulers = sultans, rootId = 1,
    jumps = rulers === sultans ? ottomanJumps : []}) {
  const tree = useMemo(() => layoutTree(rulers, rootId), [rulers, rootId]);
  const {width, height} = tree;
  const dimensions = {width, height};
  const nodes = [...tree.nodes.values()];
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
      ? constrain(camera.value.x, camera.value.y, camera.value.scale, bounds, dimensions)
      : centerOn(tree.nodes.get(rootId), bounds, dimensions);
  };

  const pan = Gesture.Pan().minDistance(7).maxPointers(1)
    .onStart(() => {panOrigin.value = camera.value;})
    .onUpdate(event => {
      if (!panOrigin.value || pinchOrigin.value) return;
      const start = panOrigin.value;
      camera.value = constrain(start.x + event.translationX, start.y + event.translationY, start.scale, viewport.value, dimensions);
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
      const scale = Math.max(fitScale(viewport.value, dimensions), Math.min(2.2, start.scale * event.scale));
      const ratio = scale / start.scale;
      camera.value = constrain(event.focalX - (focal.x - start.x) * ratio,
        event.focalY - (focal.y - start.y) * ratio, scale, viewport.value, dimensions);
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
    camera.value = zoomAt(camera.value, camera.value.scale * factor, bounds.width / 2, bounds.height / 2, bounds, dimensions);
  };
  const fit = () => {
    const bounds = viewport.value;
    if (!bounds.width) return;
    camera.value = constrain(0, 0, fitScale(bounds, dimensions), bounds, dimensions);
  };
  const jump = id => {
    if (viewport.value.width) camera.value = centerOn(tree.nodes.get(id), viewport.value, dimensions, rulers === sultans && id === 31);
  };

  return <View style={styles.shell}>
    <View style={styles.tools}>
      <Tool styles={styles} label={t('Uzaklaştır')} text="−" onPress={() => zoom(0.76)}/>
      <Tool styles={styles} label={t('Yakınlaştır')} text="+" onPress={() => zoom(1.32)}/>
      <Tool styles={styles} label={t('Tüm ağacı göster')} text={t('Tümünü gör')} onPress={fit}/>
    </View>
    <GestureDetector gesture={Gesture.Simultaneous(pan, pinch)} touchAction="none" userSelect="none">
      <View testID="family-tree-viewport" style={styles.viewport} onLayout={onLayout} collapsable={false}>
        <Animated.View testID="family-tree-canvas" style={[styles.canvas, dimensions, scene]}>
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            {nodes.map(node => <Lines key={node.ruler.id} node={node} styles={styles}/>)}
          </View>
          {nodes.map(node => <TreeNode key={node.ruler.id} node={node} styles={styles} t={t}
            onOpenRuler={onOpenRuler}/>)}
        </Animated.View>
      </View>
    </GestureDetector>
    {!!jumps.length && <View style={styles.jumps}>
      {jumps.map(([id, label]) => <Tool key={id} styles={styles} label={t(label)} text={t(label)} onPress={() => jump(id)}/>)}
    </View>}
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
  canvas: {position: 'absolute', left: 0, top: 0, transformOrigin: 'top left'},
  line: {position: 'absolute', backgroundColor: colors.canvasLine},
  node: {position: 'absolute', width: cardWidth, height: cardHeight, backgroundColor: colors.surface,
    borderRadius: 13, borderWidth: 2, borderColor: colors.canvasLine, overflow: 'hidden'},
  picture: {width: '100%', height: 91, alignItems: 'center', backgroundColor: colors.photo, overflow: 'hidden'},
  image: {width: 98, height: '100%'},
  bio: {flex: 1, justifyContent: 'center', paddingHorizontal: 7, gap: 4},
  name: {fontSize: 14, fontWeight: '800', color: colors.ink},
  reign: {fontSize: 11, color: colors.muted, fontWeight: '600'},
  tools: {flexDirection: 'row', justifyContent: 'flex-end', gap: 5, paddingHorizontal: 10, paddingTop: 6},
  jumps: {flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 5, padding: 6, backgroundColor: colors.canvas},
  tool: {minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 9,
    backgroundColor: colors.surface, borderRadius: 10, borderColor: colors.line, borderWidth: 1},
  toolText: {color: colors.green, fontSize: 13, fontWeight: '700', textAlign: 'center'},
});
