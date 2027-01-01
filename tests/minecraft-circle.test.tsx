// @vitest-environment jsdom
import assert from 'node:assert/strict';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  buildCircleBlueprintCsv,
  generateCircleBlueprint,
} from '../src/lib/minecraft-circle';
import { MinecraftCircleStudio } from '../src/components/studio/MinecraftCircleStudio';

afterEach(() => {
  cleanup();
});

describe('minecraft-circle pure engine', () => {
  it('generates symmetric 2D circles with odd/even center parity and quadrant segments', () => {
    const oddCircle = generateCircleBlueprint({
      shape: 'circle',
      width: 15,
      height: 15,
      fillMode: 'thin',
    });
    assert.equal(oddCircle.isOddCenterX, true);
    assert.equal(oddCircle.isOddCenterY, true);
    assert.equal(oddCircle.layers.length, 1);
    assert.ok(oddCircle.totalBlocks > 20);
    assert.ok(oddCircle.layers[0].segments.length >= 4);

    // Check 4-way horizontal & vertical symmetry
    const cells = oddCircle.layers[0].cells;
    for (let y = 0; y < 15; y += 1) {
      for (let x = 0; x < 15; x += 1) {
        assert.equal(cells[y][x], cells[y][14 - x]);
        assert.equal(cells[y][x], cells[14 - y][x]);
      }
    }

    const evenCircle = generateCircleBlueprint({
      shape: 'circle',
      width: 16,
      height: 16,
      fillMode: 'thick',
    });
    assert.equal(evenCircle.isOddCenterX, false);
    assert.equal(evenCircle.isOddCenterY, false);
    assert.ok(evenCircle.totalBlocks > oddCircle.totalBlocks);
  });

  it('generates 3D spheres and domes with layer-by-layer stack totals and CSV export', () => {
    const sphere = generateCircleBlueprint({
      shape: 'sphere',
      width: 11,
      height: 11,
      fillMode: 'thin',
    });
    assert.equal(sphere.layers.length, 11);
    assert.equal(
      sphere.totalBlocks,
      sphere.layers.reduce((sum, l) => sum + l.blockCount, 0),
    );
    assert.equal(
      sphere.totalStacks64 * 64 + sphere.totalRemainder,
      sphere.totalBlocks,
    );

    const dome = generateCircleBlueprint({
      shape: 'dome',
      width: 11,
      height: 11,
      fillMode: 'thin',
    });
    assert.equal(dome.layers.length, 6);

    const csv = buildCircleBlueprintCsv(sphere);
    assert.ok(
      csv.startsWith(
        'Layer,Width,Height,Blocks,Stacks64,Remainder,QuadrantSegments\n',
      ),
    );
    assert.equal(csv.split('\n').length, 12);
  });
});

describe('MinecraftCircleStudio UI', () => {
  it('renders native Japanese UI and switches to 3D sphere layer mode', () => {
    render(<MinecraftCircleStudio locale="ja" />);
    expect(screen.getByText('1. 図形タイプ')).toBeInTheDocument();
    expect(screen.getByText('右上1/4象限の連続ブロック数')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '球体 (3D 層別)' }));
    expect(screen.getByText('3D 段別ブロック一覧表')).toBeInTheDocument();
  });

  it('renders native Korean UI and supports ring thickness mode', () => {
    render(<MinecraftCircleStudio locale="ko" />);
    expect(screen.getByText('1. 도형 선택')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '링 두께 지정' }));
    expect(screen.getByLabelText('벽 두께 (블록)')).toBeInTheDocument();
  });
});
