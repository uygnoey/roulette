import { MapEntity } from '../types/MapEntity.type';

export type StageDef = {
  title: string;
  entities?: MapEntity[];
  goalY: number;
  zoomY: number;
};

export const stages: StageDef[] = [
  // MCK (BMW M Club Korea) Logo - 디테일 풍부 + 좁아졌다 넓어졌다!
  {
    title: 'MCK Logo',
    goalY: 220,
    zoomY: 220,
    entities: [
      // === 외벽 - 좁아졌다 넓어졌다! ===
      // 왼쪽 벽 - 메인
      {
        position: { x: 0, y: 0 },
        shape: {
          type: 'polyline',
          points: [
            [16.5, 0],
            [5, 0],
            [4, 8],
            [5, 18],
            // ★ 좁은 구간 1 (y=22-24) - 간격 7유닛
            [10, 22],
            [10, 24],
            [9, 28],
            [11, 38],
            [11, 42],
            [9, 50],
            [5, 58],
            [4, 72],
            // ★ 좁은 구간 2 (y=78-80) - 간격 7유닛
            [10, 78],
            [10, 80],
            [8, 85],
            [10, 95],
            [8, 108],
            // ★ 좁은 구간 3 (y=117-119) - 간격 7유닛
            [10, 117],
            [10, 119],
            [5, 125],
            [9, 140],
            [5, 155],
            [9, 170],
            [5, 176],
            // ★ 좁은 구간 4 (y=179-181) - 간격 7유닛
            [10, 179],
            [10, 181],
            [8, 188],
            [8, 210],
            [13, 220],
            [13, 230],
          ],
          rotation: 0,
        },
        type: 'static',
        props: { density: 1, angularVelocity: 0, restitution: 0.8 },
      },
      // 오른쪽 벽 - 메인
      {
        position: { x: 0, y: 0 },
        shape: {
          type: 'polyline',
          points: [
            [16.5, 0],
            [22, 0],
            [23, 8],
            [22, 18],
            // ★ 좁은 구간 1 (y=22-24) - 간격 7유닛
            [17, 22],
            [17, 24],
            [18, 28],
            [16, 38],
            [16, 42],
            [18, 50],
            [22, 58],
            [23, 72],
            // ★ 좁은 구간 2 (y=78-80) - 간격 7유닛
            [17, 78],
            [17, 80],
            [19, 85],
            [17, 95],
            [19, 108],
            // ★ 좁은 구간 3 (y=117-119) - 간격 7유닛
            [17, 117],
            [17, 119],
            [22, 125],
            [18, 140],
            [22, 155],
            [18, 170],
            [22, 176],
            // ★ 좁은 구간 4 (y=179-181) - 간격 7유닛
            [17, 179],
            [17, 181],
            [19, 188],
            [19, 210],
            [14, 220],
            [14, 230],
          ],
          rotation: 0,
        },
        type: 'static',
        props: { density: 1, angularVelocity: 0, restitution: 0.8 },
      },
      // 장애물 원들 - 벽에서 충분히 떨어진 위치에만 배치 (공 통과 공간 확보)

      // ============================================
      // ★★★ 섹션 1: BMW 로고 (맨 위) ★★★
      // ============================================
      // BMW 원형 로고 외곽
      {
        position: { x: 13.5, y: 12 },
        type: 'static',
        shape: { type: 'circle', radius: 4.5, color: '#333333' },
        props: { density: 1, angularVelocity: 0, restitution: 0.6 },
      },
      // BMW 로고 내부 원
      {
        position: { x: 13.5, y: 12 },
        type: 'static',
        shape: { type: 'circle', radius: 3.8, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0, restitution: 0.8 },
      },
      // BMW 십자 분할선 (회전!) - 속도 감소
      {
        position: { x: 13.5, y: 12 },
        type: 'kinematic',
        shape: { type: 'box', width: 7.0, height: 0.25, rotation: 0, color: '#ffffff' },
        props: { density: 1, angularVelocity: -1.2, restitution: 0.6 },
      },
      {
        position: { x: 13.5, y: 12 },
        type: 'kinematic',
        shape: { type: 'box', width: 7.0, height: 0.25, rotation: 1.5708, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0.8, restitution: 0.6 },
      },
      // BMW 내부 도깨비들
      {
        position: { x: 11.5, y: 10 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.5 },
      },
      {
        position: { x: 15.5, y: 10 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.5 },
      },
      {
        position: { x: 11.5, y: 14 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0, restitution: 1.5 },
      },
      {
        position: { x: 15.5, y: 14 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0, restitution: 1.5 },
      },

      // ============================================
      // ★★★ 섹션 2: M 스트라이프 (격하게 꺾임!) ★★★
      // ============================================
      // 입구 - 좁은 통로로 들어감 (속도 감소)
      {
        position: { x: 11, y: 25 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.2, rotation: 0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.8, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 25 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.2, rotation: -0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.8, restitution: 0.5 },
      },
      // M 스트라이프 - 3색 대각선 (파랑/진파랑/빨강) (속도 감소)
      {
        position: { x: 12.0, y: 32 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.3, rotation: -0.9, color: '#0066b1' },
        props: { density: 1, angularVelocity: -0.8, restitution: 0.6 },
      },
      {
        position: { x: 13.5, y: 35 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.3, rotation: -0.9, color: '#003d78' },
        props: { density: 1, angularVelocity: 0.7, restitution: 0.6 },
      },
      {
        position: { x: 15.0, y: 38 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.3, rotation: -0.9, color: '#e22718' },
        props: { density: 1, angularVelocity: -0.8, restitution: 0.6 },
      },
      // M자 형태 장애물! (속도 감소)
      {
        position: { x: 12.0, y: 44 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.0, height: 0.2, rotation: 0.8, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.8, restitution: 0.5 },
      },
      {
        position: { x: 13.5, y: 42 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.2, rotation: 0, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.8, restitution: 0.5 },
      },
      {
        position: { x: 15.0, y: 44 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.0, height: 0.2, rotation: -0.8, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.8, restitution: 0.5 },
      },
      // M 아래 도깨비
      {
        position: { x: 12.0, y: 48 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 15, y: 48 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#e22718' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // ★ 추가 좁은 통로! ★ (속도 감소)
      {
        position: { x: 13.5, y: 52 },
        type: 'static',
        shape: { type: 'circle', radius: 0.8, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.5 },
      },
      {
        position: { x: 12, y: 55 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.2, rotation: 0.6, color: '#0066b1' },
        props: { density: 1, angularVelocity: -0.8, restitution: 0.5 },
      },
      {
        position: { x: 15.0, y: 55 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.2, rotation: -0.6, color: '#e22718' },
        props: { density: 1, angularVelocity: 0.8, restitution: 0.5 },
      },

      // ============================================
      // ★★★ 섹션 3: BMW M Club 텍스트 ★★★
      // ============================================
      // 중앙에만 장애물 배치 (벽 공간 확보)
      {
        position: { x: 11.0, y: 63 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 13.5, y: 62 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.5, height: 0.15, rotation: -0.9, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 13.5, y: 65 },
        type: 'static',
        shape: { type: 'circle', radius: 0.35, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 16, y: 63 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // 텍스트 아래 도깨비들 - 중앙에만
      {
        position: { x: 12, y: 70 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 15, y: 70 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#e22718' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // ★ 추가 좁은 구간! ★ (속도 감소)
      {
        position: { x: 11, y: 74 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.2, rotation: 0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 74 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.0, height: 0.2, rotation: -0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.7, restitution: 0.5 },
      },
      {
        position: { x: 13.5, y: 76 },
        type: 'static',
        shape: { type: 'circle', radius: 1.0, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },

      // ============================================
      // ★★★ 섹션 4: Korea 텍스트 ★★★
      // ============================================
      // 좁은 입구 (속도 감소)
      {
        position: { x: 11, y: 78 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.15, rotation: 0.6, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 78 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.15, rotation: -0.6, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      // K (속도 감소)
      {
        position: { x: 11.0, y: 85 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.5, height: 0.15, rotation: 0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 11.0, y: 88 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.5, height: 0.15, rotation: -0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.7, restitution: 0.5 },
      },
      // O
      {
        position: { x: 12.0, y: 87 },
        type: 'static',
        shape: { type: 'circle', radius: 0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // R
      {
        position: { x: 13.5, y: 85 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.5 },
      },
      {
        position: { x: 14, y: 88 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.5, height: 0.12, rotation: 0.5, color: '#ffffff' },
        props: { density: 1, angularVelocity: -1.2, restitution: 0.5 },
      },
      // E
      {
        position: { x: 15.5, y: 86 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.12, rotation: 0, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.4 },
      },
      {
        position: { x: 15.5, y: 88 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.12, rotation: 0, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.4 },
      },
      // A (속도 감소)
      {
        position: { x: 16.0, y: 88 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.12, rotation: -0.8, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 85 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // Korea 아래 도깨비들
      {
        position: { x: 11, y: 95 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 13.5, y: 93 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 16, y: 95 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      // ★ 극도로 좁은 통로! ★ (속도 감소)
      {
        position: { x: 11, y: 100 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.2, rotation: 0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 100 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.2, rotation: -0.5, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 13.5, y: 102 },
        type: 'static',
        shape: { type: 'circle', radius: 1.2, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },

      // ============================================
      // ★★★ 섹션 5: 태극기! ★★★
      // ============================================
      // 태극 진입 - 넓어지는 구간 (속도 감소)
      {
        position: { x: 10, y: 105 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.2, rotation: -0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0.5, restitution: 0.5 },
      },
      {
        position: { x: 17.0, y: 105 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.2, rotation: 0.5, color: '#0047a0' },
        props: { density: 1, angularVelocity: -0.5, restitution: 0.5 },
      },

      // ★ 메인 태극 ★ (속도 감소)
      // 태극 빨간 바
      {
        position: { x: 13.5, y: 125 },
        type: 'kinematic',
        shape: { type: 'box', width: 10.0, height: 0.5, rotation: 0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: -0.5, restitution: 0.6 },
      },
      // 태극 파란 바
      {
        position: { x: 13.5, y: 125 },
        type: 'kinematic',
        shape: { type: 'box', width: 10.0, height: 0.5, rotation: -0.5, color: '#0047a0' },
        props: { density: 1, angularVelocity: -0.5, restitution: 0.6 },
      },
      // 중앙 도깨비 (큰거!)
      {
        position: { x: 13.5, y: 125 },
        type: 'static',
        shape: { type: 'circle', radius: 2.5, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      // 태극 안쪽 작은 원들 (S자 형태)
      {
        position: { x: 12, y: 123 },
        type: 'static',
        shape: { type: 'circle', radius: 0.8, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 15, y: 127 },
        type: 'static',
        shape: { type: 'circle', radius: 0.8, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // 태극 주변 도깨비들! - 중앙으로 이동
      {
        position: { x: 10, y: 118 },
        type: 'static',
        shape: { type: 'circle', radius: 0.6, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 17, y: 118 },
        type: 'static',
        shape: { type: 'circle', radius: 0.6, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 10, y: 132 },
        type: 'static',
        shape: { type: 'circle', radius: 0.6, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 17, y: 132 },
        type: 'static',
        shape: { type: 'circle', radius: 0.6, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // 중간 도깨비 추가
      {
        position: { x: 10, y: 125 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 17, y: 125 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      // ★ 태극 아래 극도로 좁은 통로! ★ (속도 감소)
      {
        position: { x: 10, y: 133 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.5, height: 0.2, rotation: 0.6, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 133 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.2, rotation: -0.6, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 13.5, y: 136 },
        type: 'static',
        shape: { type: 'circle', radius: 1.0, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 11, y: 139 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 16, y: 139 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },

      // ============================================
      // ★★★ 섹션 6: 건곤감리 (4괘) ★★★
      // ============================================
      // 좁아지는 통로 (속도 감소)
      {
        position: { x: 11, y: 142 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.15, rotation: 0.6, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.4 },
      },
      {
        position: { x: 16.0, y: 142 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.15, rotation: -0.6, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.4 },
      },

      // 건/乾 (하늘) - 좌상 (속도 감소)
      {
        position: { x: 10.0, y: 150 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 10.0, y: 154 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 10.0, y: 158 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },

      // 이/離 (불) - 우상 (속도 감소)
      {
        position: { x: 16.0, y: 150 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 17.0, y: 154 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.5, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 19.5, y: 153 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.5, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 17.0, y: 158 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.5, restitution: 0.5 },
      },

      // 중앙 도깨비 (건곤감리 사이)
      {
        position: { x: 13.5, y: 155 },
        type: 'static',
        shape: { type: 'circle', radius: 0.8, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.2 },
      },
      {
        position: { x: 11, y: 152 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#333333' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 16, y: 152 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#333333' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },

      // 넓어지는 구간 (속도 감소)
      {
        position: { x: 10, y: 165 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.5, height: 0.15, rotation: -0.5, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.4 },
      },
      {
        position: { x: 16.0, y: 165 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: 0.5, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.4 },
      },

      // 감/坎 (물) - 좌하 (속도 감소)
      {
        position: { x: 8.0, y: 172 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 9.0, y: 171 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 11.0, y: 176 },
        type: 'kinematic',
        shape: { type: 'box', width: 2.0, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.7, restitution: 0.5 },
      },
      {
        position: { x: 8.0, y: 180 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },
      {
        position: { x: 9.0, y: 179 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: -0.8, color: '#333333' },
        props: { density: 1, angularVelocity: 0.6, restitution: 0.5 },
      },

      // 곤/坤 (땅) - 우하 (속도 감소)
      {
        position: { x: 18.0, y: 172 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },
      {
        position: { x: 19.0, y: 171 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },
      {
        position: { x: 18.0, y: 176 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 19.0, y: 175 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 18.0, y: 180 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },
      {
        position: { x: 19.0, y: 179 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.8, height: 0.15, rotation: 0.8, color: '#333333' },
        props: { density: 1, angularVelocity: -0.6, restitution: 0.5 },
      },

      // 건곤감리 중앙 도깨비들
      {
        position: { x: 13.5, y: 175 },
        type: 'static',
        shape: { type: 'circle', radius: 0.7, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 11, y: 178 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#333333' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 16, y: 178 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#333333' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      // ★ 건곤감리 아래 극도로 좁은 통로! ★ (속도 감소)
      {
        position: { x: 11, y: 183 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.0, height: 0.2, rotation: 0.7, color: '#333333' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 183 },
        type: 'kinematic',
        shape: { type: 'box', width: 3.0, height: 0.2, rotation: -0.7, color: '#333333' },
        props: { density: 1, angularVelocity: 0.7, restitution: 0.5 },
      },
      {
        position: { x: 13.5, y: 185 },
        type: 'static',
        shape: { type: 'circle', radius: 0.8, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },

      // ============================================
      // ★★★ 섹션 7: 도깨비 파티! (마지막) ★★★
      // ============================================
      // 좁아지는 입구! (속도 감소)
      {
        position: { x: 11, y: 188 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.2, rotation: 0.8, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: -0.7, restitution: 0.5 },
      },
      {
        position: { x: 16.0, y: 188 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.2, rotation: -0.8, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0.7, restitution: 0.5 },
      },

      // 도깨비 무리! (조마조마!)
      {
        position: { x: 13.5, y: 193 },
        type: 'static',
        shape: { type: 'circle', radius: 1.0, color: '#faf9f6' },
        props: { density: 1, angularVelocity: 0, restitution: 2.2 },
      },
      {
        position: { x: 11, y: 196 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 16, y: 196 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 13.5, y: 200 },
        type: 'static',
        shape: { type: 'circle', radius: 0.6, color: '#333333' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
      {
        position: { x: 10, y: 203 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#cd2e3a' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 17, y: 203 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#0047a0' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 12, y: 206 },
        type: 'static',
        shape: { type: 'circle', radius: 0.35, color: '#0066b1' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },
      {
        position: { x: 15, y: 206 },
        type: 'static',
        shape: { type: 'circle', radius: 0.35, color: '#e22718' },
        props: { density: 1, angularVelocity: 0, restitution: 1.8 },
      },

      // 마지막 깔때기 (속도 감소)
      {
        position: { x: 11.5, y: 210 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.15, rotation: 0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: -0.5, restitution: 0.4 },
      },
      {
        position: { x: 15.5, y: 210 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.15, rotation: -0.7, color: '#ffffff' },
        props: { density: 1, angularVelocity: 0.5, restitution: 0.4 },
      },

      // 최종 서프라이즈!
      {
        position: { x: 13.5, y: 215 },
        type: 'static',
        shape: { type: 'circle', radius: 0.6, color: '#e22718' },
        props: { density: 1, angularVelocity: 0, restitution: 2.0 },
      },
    ],
  },
  {
    title: 'Wheel of fortune',
    goalY: 111,
    zoomY: 106.75,
    entities: [
      // polyline
      {
        position: { x: 0, y: 0 },
        shape: {
          type: 'polyline',
          points: [
            [16.5, -300],
            [9.25, -300],
            [9.25, 8.5],
            [2, 19.25],
            [2, 26],
            [9.75, 30],
            [9.75, 33.5],
            [1.25, 41],
            [1.25, 53.75],
            [8.25, 58.75],
            [8.25, 63],
            [9.25, 64],
            [8.25, 65],
            [8.25, 99.25],
            [15.1, 106.75],
            [15.1, 111.75],
          ],
          rotation: 0,
        },
        type: 'static',
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [16.5, -300],
            [16.5, 9.25],
            [9.5, 20],
            [9.5, 22.5],
            [17.5, 26],
            [17.5, 33.5],
            [24, 38.5],
            [19, 45.5],
            [19, 55.5],
            [24, 59.25],
            [24, 63],
            [23, 64],
            [24, 65],
            [24, 100.5],
            [16, 106.75],
            [16, 111.75],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points:
            [
              [12.75, 37.5],
              [7, 43.5],
              [7, 49.75],
              [12.75, 53.75],
              [12.75, 37.5],
            ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points:
            [
              [14.75, 37.5],
              [14.75, 43],
              [17.5, 40.25],
              [14.75, 37.5],
            ],
        },
      },
      // boxes
      {
        position: { x: 15.5, y: 30.0 },
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45 },
        type: 'static',
        props: { density: 1, angularVelocity: 0, restitution: 1 },
      },
      {
        position: { x: 15.5, y: 32 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 15.5, y: 28 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 12.5, y: 30 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 12.5, y: 32 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 12.5, y: 28 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.4, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 11.3, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 13.2, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 15.1, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 17, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 18.9, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 20.699999999999996, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 22.7, y: 66.6 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: 45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.4, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 11.3, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 13.2, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 15.1, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 17, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 18.9, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 20.699999999999996, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 22.7, y: 69.1 },
        type: 'static',
        shape: { type: 'box', width: 0.6, height: 0.1, rotation: -45 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.5, y: 92 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 12.75, y: 92 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 16, y: 92 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 19.25, y: 92 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 22.5, y: 92 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 11, y: 95 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 14.25, y: 95 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 17.5, y: 95 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 20.75, y: 95 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.5, y: 98 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 12.75, y: 98 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 16, y: 98 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 19.25, y: 98 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 22.5, y: 98 },
        type: 'static',
        shape: {
          type: 'box',
          width: 0.25,
          height: 0.25,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },

      // wheels
      {
        position: { x: 8, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 3.5, restitution: 0 },
      },
      {
        position: { x: 12, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -3.5, restitution: 0 },
      },
      {
        position: { x: 16, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 3.5, restitution: 0 },
      },
      {
        position: { x: 20, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -3.5, restitution: 0 },
      },
      {
        position: { x: 24, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 3.5, restitution: 0 },
      },
      {
        position: { x: 14, y: 106.75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -1.2, restitution: 0 },
      },
    ],
  },
  {
    'title': 'BubblePop',
    'goalY': 83,
    'zoomY': 78,
    'entities': [{
      'type': 'static',
      'position': { 'x': 10.375, 'y': -108.5 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': {
        'type': 'polyline',
        'rotation': 0,
        'points': [[6.125, -191.5], [-1.125, -191.5], [-1.125, 108.5], [-1.125, 151.5], [-6.125, 158.5], [-1.125, 161.5], [-1.125, 179.5], [-0.9128679656440362, 179.7498817789222], [-1.125, 179.9997635578444], [-1.125, 183.5], [1.625, 188.5], [1.625, 191.5]],
      },
    }, {
      'type': 'static',
      'position': { 'x': 16.25, 'y': -108.5 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': {
        'type': 'polyline',
        'rotation': 0,
        'points': [[0.25, -191.5], [0.25, 158.5], [3.25, 162.5], [2.25, 164.5], [3.25, 166.5], [0.25, 169.5], [0.25, 179.5], [0.03786796564403616, 179.75925677892224], [0.25, 179.9997635578444], [0.25, 183.5], [-3.25, 188.5], [-3.25, 191.5]],
      },
    }, {
      'type': 'static',
      'position': { 'x': 16.5, 'y': 55.75 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': {
        'type': 'polyline',
        'rotation': 0,
        'points': [[0, -3.25], [1, -1.75], [0, 0.25], [1, 2.25], [0, 3.25], [-1, 0.25], [0, -3.25]],
      },
    }, {
      'type': 'static',
      'position': { 'x': 10.375, 'y': 48.25 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': {
        'type': 'polyline',
        'rotation': 0,
        'points': [[-1.125, -2.75], [-4.125, 1.25], [-1.125, 2.75], [4.125, 2.25], [-1.125, -2.75]],
      },
    }, {
      'type': 'static',
      'position': { 'x': 10.15625, 'y': 26.75 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'polyline', 'rotation': 0, 'points': [[-0.90625, -0.75], [0.90625, 0.75]] },
    }, {
      'type': 'static',
      'position': { 'x': 15.59375, 'y': 26.75 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'polyline', 'rotation': 0, 'points': [[0.90625, -0.75], [-0.90625, 0.75]] },
    }, {
      'type': 'static',
      'position': { 'x': 12.875, 'y': 29.25 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'polyline', 'rotation': 0, 'points': [[-1.8125, 0.75], [0, -0.75], [1.8125, 0.75]] },
    }, {
      'type': 'static',
      'position': { 'x': 10.15625, 'y': 31.75 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'polyline', 'rotation': 0, 'points': [[-0.90625, -0.75], [0.90625, 0.75]] },
    }, {
      'type': 'static',
      'position': { 'x': 15.59375, 'y': 31.75 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'polyline', 'rotation': 0, 'points': [[0.90625, -0.75], [-0.90625, 0.75]] },
    }, {
      'type': 'static',
      'position': { 'x': 12.875, 'y': 34.25 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'polyline', 'rotation': 0, 'points': [[-1.8125, 0.75], [0, -0.75], [1.8125, 0.75]] },
    }, {
      'type': 'static',
      'position': { 'x': 9.25, 'y': 18 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 11.25, 'y': 18 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 13.25, 'y': 18 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 15.25, 'y': 18 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 10.5, 'y': 19 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 12.5, 'y': 19 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 14.5, 'y': 19 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 16.5, 'y': 19 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 9.25, 'y': 20 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 11.25, 'y': 20 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 13.25, 'y': 20 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 15.25, 'y': 20 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 10.5, 'y': 21 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 12.5, 'y': 21 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 14.5, 'y': 21 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 16.5, 'y': 21 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 9.25, 'y': 22 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 11.25, 'y': 22 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 13.25, 'y': 22 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 15.25, 'y': 22 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 10.5, 'y': 23 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 12.5, 'y': 23 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 14.5, 'y': 23 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 16.5, 'y': 23 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 0.15, 'height': 0.15 },
    }, {
      'type': 'static',
      'position': { 'x': 9.400000000000002, 'y': 39 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 3, 'height': 3 },
    }, {
      'type': 'static',
      'position': { 'x': 16.5, 'y': 43 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0.7853981633974483, 'width': 3, 'height': 3 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 10.7, 'y': 10 },
      'props': { 'angularVelocity': 10, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 0.5, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 14.7, 'y': 10 },
      'props': { 'angularVelocity': -10, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 0.5, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 12.7, 'y': 10 },
      'props': { 'angularVelocity': 10, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 0.5, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 10.7, 'y': 14 },
      'props': { 'angularVelocity': -3, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 2, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 14.7, 'y': 14 },
      'props': { 'angularVelocity': 3, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 2, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 11.2, 'y': 44 },
      'props': { 'angularVelocity': -5, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 0.5, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 10.3, 'y': 75 },
      'props': { 'angularVelocity': 8, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 1, 'height': 0.1 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 15.462132034355964, 'y': 75 },
      'props': { 'angularVelocity': -8, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 1, 'height': 0.1 },
    }, {
      'type': 'static',
      'position': { 'x': 11, 'y': 65 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 13, 'y': 65 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 15, 'y': 65 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 12, 'y': 67.5 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 14, 'y': 67.5 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 13, 'y': 69.77058813837772 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.8 },
    }, {
      'type': 'static',
      'position': { 'x': 10.7, 'y': 77.5 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.8 },
    }, {
      'type': 'static',
      'position': { 'x': 14.7, 'y': 77.5 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.8 },
    }, {
      'type': 'static',
      'position': { 'x': 12.625, 'y': 80 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 1.5 },
    }, {
      'type': 'static',
      'position': { 'x': 12.625, 'y': 80 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 1.2 },
    }, {
      'type': 'kinematic',
      'position': { 'x': 12.625, 'y': 56.00000000000001 },
      'props': { 'angularVelocity': -8, 'density': 1, 'restitution': 0 },
      'shape': { 'type': 'box', 'rotation': 0, 'width': 1, 'height': 0.1 },
    }, {
      'type': 'static',
      'position': { 'x': 9.947604593262161, 'y': 62.59581680393866 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 11.947604593262161, 'y': 62.59581680393866 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 13.947604593262161, 'y': 62.59581680393866 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }, {
      'type': 'static',
      'position': { 'x': 15.828283102570442, 'y': 62.59581680393866 },
      'props': { 'angularVelocity': 0, 'density': 1, 'restitution': 1.5, 'life': 1 },
      'shape': { 'type': 'circle', 'radius': 0.5 },
    }],
  },
  {
    title: 'Pot of greed',
    goalY: 111,
    zoomY: 110,
    entities: [
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [17, -300],
            [9, -300],
            [9, 8.5],
            [2, 15],
            [6, 61.5],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [7, 71],
            [9, 101],
            [8, 100.5],
            [6, 100],
            [5, 90],
            [4, 70],
            [7, 71],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [17, -300],
            [17, 8.5],
            [24, 15],
            [20, 61.5],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [19, 71],
            [17, 101],
            [18, 100.5],
            [20, 100],
            [21, 90],
            [22, 70],
            [19, 71],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [11, 88],
            [12, 90],
            [12, 112],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [15, 88],
            [14, 90],
            [14, 112],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [12, 102],
            [11, 103],
            [9, 104],
            [8, 104],
            [6, 103],
            [5, 102],
            [4, 100],
            [3, 90],
            [2, 70],
            [3, 65],
            [4, 63],
            [5, 62],
            [6, 61.5],
          ],
        },
      },
      {
        type: 'static',
        position: { x: 0, y: 0 },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'polyline',
          rotation: 0,
          points: [
            [14, 102],
            [15, 103],
            [17, 104],
            [18, 104],
            [20, 103],
            [21, 102],
            [22, 100],
            [23, 90],
            [24, 70],
            [23, 65],
            [22, 63],
            [21, 62],
            [20, 61.5],
          ],
        },
      },
      {
        position: { x: 13, y: 20 },
        type: 'static',
        shape: {
          type: 'box',
          width: 3,
          height: 3,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 13, y: 55 },
        type: 'static',
        shape: {
          type: 'box',
          width: 3,
          height: 3,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 8, y: 37 },
        type: 'static',
        shape: {
          type: 'box',
          width: 2,
          height: 2,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 18, y: 37 },
        type: 'static',
        shape: {
          type: 'box',
          width: 2,
          height: 2,
          rotation: 0.7853981633974483,
        },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 11, y: 12 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -3, restitution: 0 },
      },
      {
        position: { x: 15, y: 12 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 3, restitution: 0 },
      },
      {
        position: { x: 8, y: 104 },
        type: 'kinematic',
        shape: { type: 'box', width: 1, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 6, y: 103 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.5, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 4, y: 100 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.5, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 3.5, y: 95 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 3, y: 90 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 2.75, y: 85 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 2.5, y: 80 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 2.25, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 2, y: 70 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: -10, restitution: 0 },
      },
      {
        position: { x: 18, y: 104 },
        type: 'kinematic',
        shape: { type: 'box', width: 1, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 20, y: 103 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.5, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 22, y: 100 },
        type: 'kinematic',
        shape: { type: 'box', width: 1.5, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 22.5, y: 95 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 23, y: 90 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 23.25, y: 85 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 23.5, y: 80 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 23.75, y: 75 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
      {
        position: { x: 24, y: 70 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0 },
        props: { density: 1, angularVelocity: 10, restitution: 0 },
      },
    ],
  },
  {
    title: 'Yoru ni Kakeru',
    goalY: 248,
    zoomY: 234.5,
    entities: [
      {
        position: { x: 2, y: 0 },
        shape: {
          type: 'box',
          width: 1,
          height: 800,
          rotation: 0,
          color: '#222',
          bloomColor: '#777',
        },
        type: 'static',
        props: { density: 500, angularVelocity: 0, restitution: 0 },
      },
      {
        type: 'static',
        position: { x: 21, y: 0 },
        props: { density: 500, angularVelocity: 0, restitution: 0 },
        shape: {
          type: 'box',
          rotation: 0,
          width: 1,
          height: 800,
          color: '#222',
          bloomColor: '#777',
        },
      },
      {
        position: { x: 4.0, y: 25.0 },
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        type: 'static',
        props: { density: 1, angularVelocity: 0, restitution: 1 },
      },
      {
        position: { x: 4.0, y: 30.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 4.0, y: 35.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 4.0, y: 40.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.0, y: 25.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.0, y: 30.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.0, y: 35.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 9.0, y: 40.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 14.0, y: 25.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 14.0, y: 30.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 14.0, y: 35.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 14.0, y: 40.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 19.0, y: 25.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 19.0, y: 30.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 19.0, y: 35.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },
      {
        position: { x: 19.0, y: 40.0 },
        type: 'static',
        shape: { type: 'box', width: 0.2, height: 0.2, rotation: -45, color: '#818fb4' },
        props: { density: 1, angularVelocity: 0, restitution: 0 },
      },

      {
        position: { x: 6.5, y: 27.5 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0, color: '#9bec00' },
        props: { density: 1, angularVelocity: 2.0, restitution: 0 },
      },
      {
        position: { x: 6.5, y: 37.5 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0, color: '#ff6868' },
        props: { density: 1, angularVelocity: 2.0, restitution: 0 },
      },
      {
        position: { x: 11.5, y: 32.5 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0, color: '#80b3ff' },
        props: { density: 2, angularVelocity: 4.0, restitution: 0 },
      },
      {
        position: { x: 16.5, y: 27.5 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0, color: '#ff6868' },
        props: { density: 1, angularVelocity: -2.0, restitution: 0 },
      },
      {
        position: { x: 16.5, y: 37.5 },
        type: 'kinematic',
        shape: { type: 'box', width: 2, height: 0.1, rotation: 0, color: '#9bec00' },
        props: { density: 1, angularVelocity: -2.0, restitution: 0 },
      },

      {
        position: { x: 10.0, y: 26.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 26.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.0, y: 26.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.0, y: 27.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 27.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.0, y: 27.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.0, y: 29.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 29.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.0, y: 29.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 5.0, y: 31.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 31.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 31.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.0, y: 32.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 32.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 32.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.0, y: 34.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 34.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 34.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 15.0, y: 31.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 31.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.0, y: 31.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.0, y: 32.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 32.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.0, y: 32.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.0, y: 34.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 34.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.0, y: 34.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 10.0, y: 36.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 36.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.0, y: 36.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.0, y: 37.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 37.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.0, y: 37.5 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.0, y: 39.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 39.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.0, y: 39.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 11.5, y: 50.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 6.5, height: 0.1, rotation: 0, color: '#5c5470' },
        props: { density: 1, angularVelocity: -2.0, restitution: 0 },
      },

      {
        position: { x: 3.5, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.0, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.0, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.0, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.0, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 20.0, y: 60.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.0, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.0, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.0, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.0, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.0, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.0, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 63.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe227' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.5, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.0, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.0, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.0, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.0, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 20.0, y: 66.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#fff4b7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 4.5, y: 75.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.1, rotation: 0, color: '#ff577f' },
        props: { density: 1, angularVelocity: -4.0, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 75.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.1, rotation: 0, color: '#ff577f' },
        props: { density: 1, angularVelocity: 4.0, restitution: 0 },
      },

      {
        position: { x: 3.8, y: 90.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.0, restitution: 0 },
      },
      {
        position: { x: 19.2, y: 90.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.0, restitution: 0 },
      },
      {
        position: { x: 5.8, y: 92.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.2, restitution: 0 },
      },
      {
        position: { x: 17.2, y: 92.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.2, restitution: 0 },
      },
      {
        position: { x: 7.8, y: 94.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.4, restitution: 0 },
      },
      {
        position: { x: 15.2, y: 94.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.4, restitution: 0 },
      },
      {
        position: { x: 9.8, y: 96.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 13.2, y: 96.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },

      {
        position: { x: 3.8, y: 94.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.2, restitution: 0 },
      },
      {
        position: { x: 19.2, y: 94.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.2, restitution: 0 },
      },
      {
        position: { x: 5.8, y: 96.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.4, restitution: 0 },
      },
      {
        position: { x: 17.2, y: 96.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.4, restitution: 0 },
      },
      {
        position: { x: 7.8, y: 98.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 15.2, y: 98.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 9.8, y: 100.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.8, restitution: 0 },
      },
      {
        position: { x: 13.2, y: 100.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.8, restitution: 0 },
      },

      {
        position: { x: 10.0, y: 90.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.0, y: 90.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 92.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.0, y: 92.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.0, y: 94.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.0, y: 94.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.0, y: 96.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.0, y: 96.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ffe3fe' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 10.0, y: 94.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.0, y: 94.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.0, y: 96.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.0, y: 96.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.0, y: 98.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.0, y: 98.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.0, y: 100.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.0, y: 100.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#ff94cc' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 4.5, y: 100.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 5.0, height: 0.1, rotation: 0, color: '#5c8374' },
        props: { density: 1, angularVelocity: -2.5, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 100.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 5.0, height: 0.1, rotation: 0, color: '#5c8374' },
        props: { density: 1, angularVelocity: 2.5, restitution: 0 },
      },

      {
        position: { x: 3.8, y: 104.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.4, restitution: 0 },
      },
      {
        position: { x: 19.2, y: 104.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.4, restitution: 0 },
      },
      {
        position: { x: 5.8, y: 106.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 17.2, y: 106.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 7.8, y: 108.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.8, restitution: 0 },
      },
      {
        position: { x: 15.2, y: 108.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 1.8, restitution: 0 },
      },
      {
        position: { x: 9.8, y: 110.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 2.0, restitution: 0 },
      },
      {
        position: { x: 13.2, y: 110.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#c7ffd8' },
        props: { density: 1, angularVelocity: 2.0, restitution: 0 },
      },

      {
        position: { x: 3.8, y: 108.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 19.2, y: 108.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.6, restitution: 0 },
      },
      {
        position: { x: 5.8, y: 110.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.8, restitution: 0 },
      },
      {
        position: { x: 17.2, y: 110.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 1.8, restitution: 0 },
      },
      {
        position: { x: 7.8, y: 112.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 2.0, restitution: 0 },
      },
      {
        position: { x: 15.2, y: 112.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 2.0, restitution: 0 },
      },
      {
        position: { x: 9.8, y: 114.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 2.2, restitution: 0 },
      },
      {
        position: { x: 13.2, y: 114.0 },
        type: 'static',
        shape: { type: 'box', width: 0.1, height: 0.1, rotation: -90, color: '#98ded9' },
        props: { density: 1, angularVelocity: 2.2, restitution: 0 },
      },

      {
        position: { x: 3.5, y: 105.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 105.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 3.5, y: 107.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 107.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 107.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 107.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 3.5, y: 109.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 109.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 109.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 109.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 109.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 109.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.5, color: '#edeef7' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 5.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#e6176d' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 5 },
      },
      {
        position: { x: 17.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#e6176d' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 5 },
      },
      {
        position: { x: 5.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 1.2, color: '#e64588' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 4 },
      },
      {
        position: { x: 17.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 1.2, color: '#e64588' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 4 },
      },
      {
        position: { x: 5.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 2.0, color: '#e673a3' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 3 },
      },
      {
        position: { x: 17.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 2.0, color: '#e673a3' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 3 },
      },
      {
        position: { x: 5.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 2.8, color: '#e6a1bd' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 2 },
      },
      {
        position: { x: 17.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 2.8, color: '#e6a1bd' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 2 },
      },
      {
        position: { x: 5.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 3.8, color: '#e6cfd8' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 115.0 },
        type: 'static',
        shape: { type: 'circle', radius: 3.8, color: '#e6cfd8' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 11.5, y: 120.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.4, color: '#e6176d' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 5 },
      },
      {
        position: { x: 11.5, y: 120.0 },
        type: 'static',
        shape: { type: 'circle', radius: 1.2, color: '#e64588' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 4 },
      },
      {
        position: { x: 11.5, y: 120.0 },
        type: 'static',
        shape: { type: 'circle', radius: 2.0, color: '#e673a3' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 3 },
      },
      {
        position: { x: 11.5, y: 120.0 },
        type: 'static',
        shape: { type: 'circle', radius: 2.8, color: '#e6a1bd' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 2 },
      },
      {
        position: { x: 11.5, y: 120.0 },
        type: 'static',
        shape: { type: 'circle', radius: 3.8, color: '#e6cfd8' },
        props: { angularVelocity: 0.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 4.5, y: 130.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 5.0, height: 0.1, rotation: 0, color: '#435585' },
        props: { density: 1, angularVelocity: 0.25, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 130.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 5.0, height: 0.1, rotation: 0, color: '#5c8374' },
        props: { density: 1, angularVelocity: -0.32, restitution: 0 },
      },
      {
        position: { x: 4.5, y: 140.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.1, rotation: 30, color: '#610c9f' },
        props: { density: 1, angularVelocity: 0.32, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 140.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.1, rotation: -30, color: '#872341' },
        props: { density: 1, angularVelocity: -0.32, restitution: 0 },
      },
      {
        position: { x: 4.5, y: 150.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 5.0, height: 0.1, rotation: 60, color: '#503c3c' },
        props: { density: 1, angularVelocity: 0.32, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 150.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 5.0, height: 0.1, rotation: -60, color: '#5c5470' },
        props: { density: 1, angularVelocity: -0.32, restitution: 0 },
      },
      {
        position: { x: 4.5, y: 160.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.1, rotation: 90, color: '#1a3636' },
        props: { density: 1, angularVelocity: 0.32, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 160.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 4.0, height: 0.1, rotation: -90, color: '#522258' },
        props: { density: 1, angularVelocity: -0.32, restitution: 0 },
      },

      {
        position: { x: 3.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 135.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 140.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 144.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 147.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 149.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 3.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 4.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 5.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 6.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 7.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 8.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 9.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 10.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 11.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 12.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 13.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 14.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 15.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 16.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 17.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 18.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },
      {
        position: { x: 19.5, y: 150.0 },
        type: 'static',
        shape: { type: 'circle', radius: 0.2, color: '#e6e1ae' },
        props: { angularVelocity: 1.0, density: 1, restitution: 1.5, life: 1 },
      },

      {
        position: { x: 4.5, y: 180.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 6.0, height: 0.1, rotation: 0, color: '#ccb1b1' },
        props: { density: 1, angularVelocity: 4.6, restitution: 0 },
      },
      {
        position: { x: 18.5, y: 180.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 7.0, height: 0.1, rotation: 0, color: '#b1ccb1' },
        props: { density: 1, angularVelocity: -4.0, restitution: 0 },
      },

      {
        position: { x: 11.5, y: 195.0 },
        type: 'kinematic',
        shape: { type: 'box', width: 8.0, height: 0.1, rotation: 0, color: '#b3ccff' },
        props: { density: 1, angularVelocity: 5.5, restitution: 0 },
      },
    ],
  },
];
