export const ASSETS_BASE_URL = 'https://72dot.com/viewer/';

export interface CableItemConfig {
  id?: string;
  start?: string;
  end?: string;
  radius?: number;
  tension?: number;
  startTension?: number;
  endTension?: number;
  tubularSegments?: number;
  radialSegments?: number;
}

export interface CablesCollisionConfig {
  subdivisions: number;
  iterations: number;
  surfaceMargin: number;
  stiffness: number;
  anchorClearanceNodes: number;
}

export interface CablesConfig {
  enabled: boolean;
  count: number;
  prefix: string;
  material: string;
  radius: number;
  tubularSegments: number;
  radialSegments: number;
  tension: number;
  collision?: Partial<CablesCollisionConfig>;
  items?: CableItemConfig[];
}

export interface PistonItemConfig {
  id?: string;
  anchorA?: string;
  anchorB?: string;
  start?: string;
  end?: string;
}

export interface PistonsConfig {
  enabled: boolean;
  items?: PistonItemConfig[];
}

export interface JointConstraintRef {
  src: (number | string)[];
  dst: (number | string)[];
}

export interface JointConstraintRule {
  target: string;
  minRef?: JointConstraintRef;
  maxRef?: JointConstraintRef;
}

export interface JointConfigItem {
  id: string;
  axis: 'x' | 'y' | 'z';
  limits: [number | string, number | string] | null;
  /** (선택) 레거시 단일 제약 — 물리 충돌(BVH) 사용 시 생략 가능 */
  constraint?: JointConstraintRule;
  /** (선택) 다중 축 제약 — 물리 충돌(BVH) 사용 시 생략 가능 */
  constraints?: JointConstraintRule[];
}

export interface CollisionConfig {
  /** 파츠 간 실시간 물리 충돌(BVH) 정지 활성화 여부 */
  enabled: boolean;
  /**
   * 직접 연결된 인접 부모-자식 관절 쌍(예: upper↔lower, arm_frame↔upper)은
   * 단일 축 limits로 제어하고 BVH 충돌 검사에서 제외할지 여부 (true 권장: 베어링/플랜지 허위 잠김 방지)
   */
  ignoreAdjacentPairs: boolean;
  /**
   * 초기 기본 자세(0°)에서 이미 맞닿아 있는 미세 겹침 삼각형을 자동 마스킹할지 여부
   */
  autoMaskHingeSeam: boolean;
  /** 큰 각도 이동 시 중간 관통(Tunneling)을 막기 위한 스위프 검사 간격(도) */
  sweepStepDeg: number;
  /** 충돌 발생 시 접촉 임계 각도를 찾기 위한 이진 탐색(Binary Search) 반복 횟수 */
  binarySearchSteps: number;
  /** 충돌 감지 후 시각적 겹침을 방지하기 위한 미세 안전 여유각(도) */
  safetyMarginDeg: number;
  /** 상호 회전 제한(constraint)이 JSON에 있을 때 타 축을 함께 밀어낼지 여부 */
  cascadingAutoClamp: boolean;
  /** 기본 각도 제한(limits) 도달 시 조인트 링 색상 */
  limitReachColor: string;
  /** 물리적 파츠 접촉(BVH 충돌) 정지 시 조인트 링 색상 */
  collisionStopColor: string;
  /**
   * 물리 충돌을 검사할 비인접 파츠 쌍 목록 ([관절A, 관절B])
   * (인접 관절은 각 축 JSON limits로 제어)
   */
  pairs?: [string, string][];
}

export interface LedConfig {
  enabled: boolean;
  color?: string;
  offColor?: string;
  emissiveIntensity: number;
  minIntensity: number;
  blinkPeriod: number;
  blinkMode: 'smooth' | 'step';
}

export interface GlassMaterialProps {
  roughness: number;
  metalness: number;
  transmission: number;
  thickness: number;
  ior: number;
  dispersion: number;
  clearcoat: number;
  clearcoatRoughness: number;
  specularIntensity: number;
  specularColor: string;
  attenuationColor: string;
  attenuationDistance: number;
  envMapIntensity: number;
}

export interface MenuGlassConfig {
  face: GlassMaterialProps;
  side: GlassMaterialProps;
}

export interface GlitchConfig {
  enabled: boolean;
  duration: number;
  mode: 'wild' | 'mild';
}

export interface MenuDofConfig {
  enabled: boolean;
  focus: number;
  aperture: number;
  maxblur: number;
  transition_aperture?: number;
  transition_maxblur?: number;
}

export interface ViewerOutlineConfig {
  edgeStrength: number;
  minClamp: number;
  maxClamp: number;
  refZoom: number;
  pulsePeriod: number;
  visibleEdgeColor: string;
  hiddenEdgeColor: string;
  xRay?: boolean;
}

export interface MenuOutlineConfig {
  edgeStrength: number;
  minClamp: number;
  maxClamp: number;
  refDist: number;
  pulsePeriod: number;
  visibleEdgeColor: string;
  hiddenEdgeColor: string;
  xRay?: boolean;
}

export interface BasePlateConfig {
  enabled: boolean;
  target: string;
  radius: number;
  shadow_radius?: number;
  shadow_offset_x?: number;
  shadow_offset_z?: number;
  shadow_far?: number;
  rt_size?: number;
  shadow_blur: number;
  shadow_blur_min?: number;
  shadow_blur_max?: number;
  shadow_blur_falloff?: number;
  shadow_falloff?: number;
  shadow_darkness: number;
  shadow_opacity: number;
  /** Contact Shadow 색상 (hex 또는 CSS 변수, 기본 '#000000' → 유리판 민트 톤 '#75ede1' 등 지정 가능) */
  shadow_color?: string;
  plane_color: string;
  plane_opacity: number;
}

export interface MenuCausticsConfig {
  /** Rainbow Caustics 활성화 여부 */
  enabled: boolean;
  /** 벽면으로부터 코스틱스가 시작되는 최대 임계 거리 (m, 권장: 2.4 ~ 4.2, 기본 3.6) */
  maxDist: number;
  /** 최대 선명도 기준 최소 거리 (m, 기본 0.05) */
  minDist: number;
  /** 화이트 벽면 감산 착색 강도 (권장: 0.3 ~ 0.8, 기본 0.45) */
  intensity: number;
  /** 프리즘 파장 분산 폭 — 거리에 비례해 확산 (권장: 0.08 ~ 0.22, 기본 0.14) */
  dispersion: number;
  /** 둥근 사각 베벨 링 기본 폭 (m, 권장: 0.03 ~ 0.08, 기본 0.055) */
  rimWidth: number;
  /** 유리판 중앙 볼록 렌즈 집광 강도 (권장: 0.15 ~ 0.4, 기본 0.24) */
  coreIntensity: number;
  /** 유리판 회전각(Normal)에 따른 굴절 초점 이동 계수 (권장: 0.15 ~ 0.45, 기본 0.28) */
  refractShift: number;
  /** 프리즘 착색 채도 보정 (권장: 1.0 ~ 1.4, 기본 1.18) */
  saturation: number;
  /** 유리판 중앙 투과광이 Contact Shadow를 밝히는 비율 (권장: 0.25 ~ 0.6, 기본 0.45) */
  shadowLift: number;
}

export const DEFAULT_MENU_CAUSTICS_CONFIG: MenuCausticsConfig = {
  enabled: true,
  maxDist: 3.0,
  minDist: 0.05,
  intensity: 0.75,
  dispersion: 0.05,
  rimWidth: 0.05,
  coreIntensity: 0.25,
  refractShift: 0.25,
  saturation: 1.5,
  shadowLift: 0.5
};

export interface MenuFloorConfig {
  enabled: boolean;
  floorY: number;
  floorSize: number;
  shadowWidth: number;
  shadowDepth: number;
  shadowCenterZ: number;
  shadowFar: number;
  rtSize: number;
  /** Contact Shadow가 시작되는 최대 임계 거리 (m, 권장: 2.4 ~ 4.2, 기본 3.6) */
  shadow_max_dist?: number;
  /** Contact Shadow 최대 선명도 기준 최소 거리 (m, 기본 0.05) */
  shadow_min_dist?: number;
  shadow_blur: number;
  shadow_blur_min?: number;
  shadow_blur_max?: number;
  shadow_blur_falloff?: number;
  shadow_falloff?: number;
  shadow_perspective_scale?: number;
  shadow_perspective_scale_x?: number;
  shadow_perspective_scale_z?: number;
  shadow_darkness: number;
  shadow_opacity: number;
  /** Contact Shadow 색상 (hex 또는 CSS 변수, 기본 '#000000' → 유리판 민트 톤 '#75ede1' 등 지정 가능) */
  shadow_color?: string;
  plane_color: string;
  plane_opacity: number;
  caustics?: Partial<MenuCausticsConfig>;
}

export interface JointTelemetry {
  id: string;
  label: string;
  axis: 'x' | 'y' | 'z';
  currentDeg: number;
  targetDeg: number;
  baseLimits: [number, number] | null;
  dynamicLimits: [number, number] | null;
  recordedMin: number;
  recordedMax: number;
  isLimitReached: boolean;
  isColliding: boolean;
  collidingWith: string | null;
}

export const DEFAULT_CABLES_COLLISION_CONFIG: CablesCollisionConfig = {
  /** 케이블 물리 질점 분할 수 (권장 범위: 16 ~ 40, 기본 28 — 높을수록 곡선·접촉이 매끄러우나 연산량 증가) */
  subdivisions: 32,
  /** 프레임당 솔버 반복 횟수 (권장 범위: 6 ~ 16, 기본 12 — 높을수록 길이 유지 및 표면 밀착이 단단해짐) */
  iterations: 12,
  /** 로봇 파츠 표면과 케이블 외피 사이의 미세 안전 여유 거리 (m, 권장 범위: 0.002 ~ 0.01) */
  surfaceMargin: 0.005,
  /** 케이블 탄성 및 베지어 형상 복원 강도 (권장 범위: 0.8 ~ 1.0, 1.0에 가까울수록 출렁임 없이 단단함) */
  stiffness: 1.0,
  /** 양 끝 커넥터(앵커)에 인접해 부모 파츠 접촉 검사를 면제하고 출발 방향을 유지할 노드 개수 (권장 범위: 1 ~ 4) */
  anchorClearanceNodes: 2
};

export const DEFAULT_CABLES_CONFIG: CablesConfig = {
  enabled: false,
  count: 0,
  prefix: 'hose',
  material: 'inovance.cable',
  radius: 0.03,
  tubularSegments: 96,
  radialSegments: 16,
  tension: 0.45,
  collision: { ...DEFAULT_CABLES_COLLISION_CONFIG },
  items: []
};

export const DEFAULT_PISTONS_CONFIG: PistonsConfig = {
  enabled: false,
  items: []
};

export const DEFAULT_COLLISION_CONFIG: CollisionConfig = {
  enabled: true,
  ignoreAdjacentPairs: true,
  autoMaskHingeSeam: true,
  sweepStepDeg: 2.0,
  binarySearchSteps: 8,
  safetyMarginDeg: 0.3,
  cascadingAutoClamp: true,
  limitReachColor: 'var(--color-status-error)',
  collisionStopColor: 'var(--color-status-warn)',
  pairs: [
    // 비인접 파츠 간 다축 자기충돌 쌍 (인접 관절은 각 축 JSON limits로 제어)
    ['arm_frame_joint', 'lower_joint'],
    ['arm_frame_joint', 'base_joint'],
    ['arm_pipe_joint', 'lower_joint'],
    ['arm_pipe_joint', 'base_joint'],
    ['arm_pipe_joint', 'upper_joint'],
    ['hand_joint', 'lower_joint'],
    ['hand_joint', 'base_joint'],
    ['hand_joint', 'upper_joint'],
    ['hand_joint', 'arm_frame_joint'],
    ['upper_joint', 'base_joint']
  ]
};

export const DEFAULT_LED_CONFIG: LedConfig = {
  enabled: false,
  color: "var(--color-secondary)",
  offColor: "var(--color-led-off)",
  emissiveIntensity: 1.0,
  minIntensity: 0.2,
  blinkPeriod: 1.0,
  blinkMode: 'smooth'
};

export const DEFAULT_BASE_PLATE_CONFIG: BasePlateConfig = {
  enabled: true,
  target: "base_joint",
  radius: 2.5,
  shadow_radius: 0,
  shadow_offset_x: 0,
  shadow_offset_z: 0,
  shadow_far: 0.75,
  rt_size: 1024,
  shadow_blur: 0.5,
  shadow_blur_min: 0.1,
  shadow_blur_max: 2.0,
  shadow_blur_falloff: 1.3,
  shadow_falloff: 1.3,
  shadow_darkness: 1.0,
  shadow_opacity: 1,
  plane_color: "var(--color-bg)",
  plane_opacity: 1
};

export const DEFAULT_MENU_GLASS_CONFIG: MenuGlassConfig = {
  face: {
    roughness: 0.2,
    metalness: 0.0,
    transmission: 0.86,
    thickness: 0.15,
    ior: 1.52,
    dispersion: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    specularIntensity: 0.0,
    specularColor: "var(--color-bg)",
    attenuationColor: "var(--color-glass)",
    attenuationDistance: 0.8,
    envMapIntensity: 0.0
  },
  side: {
    roughness: 0.08,
    metalness: 0.0,
    transmission: 0.92,
    thickness: 0.28,
    ior: 1.54,
    dispersion: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    specularIntensity: 1.4,
    specularColor: "var(--color-bg)",
    attenuationColor: "var(--color-glass)",
    attenuationDistance: 0.35,
    envMapIntensity: 1.5
  }
};

export const VIEWER_CONFIG = {
  modelPath: `${ASSETS_BASE_URL}models/`,
  modelFile: null as string | null,
  configFile: null as string | null,
  envPath: `${ASSETS_BASE_URL}textures/`,
  envFile: 'envmap.hdr',
  title: 'ROBOT GALLERY',
  visuals: {
    debug: false,
    base_plate: { ...DEFAULT_BASE_PLATE_CONFIG } as BasePlateConfig,
    joint_rings: { enabled: true, color: "var(--color-secondary)", radius: 0.35, tube: 0.02, opacity: 0.5 },
    cables: { ...DEFAULT_CABLES_CONFIG },
    pistons: { ...DEFAULT_PISTONS_CONFIG },
    collision: { ...DEFAULT_COLLISION_CONFIG },
    mediapipe: {
      connectors: { color: "var(--color-primary)", lineWidth: 4 },
      landmarks: { color: "var(--color-bg)", lineWidth: 2, radius: 4 }
    },
    menu_glass: { ...DEFAULT_MENU_GLASS_CONFIG },
    holo_hand: {
      coreColor: "var(--color-primary)",
      rimColor: "var(--color-secondary)",
      fresnelPower: 0.8,
      coreAlpha: 0.0,
      rimAlpha: 1.0,
      contactTightness: 0.75,
      pinchSnapRadiusRatio: 0.20,
      perspective: true
    },
    selection: {
      tint_color: "var(--color-primary)",
      tint_alpha: 1.0
    },
    menu_dof: {
      enabled: true,
      focus: 2.0,
      aperture: 0.003,
      maxblur: 0.003,
      transition_aperture: 0.025,
      transition_maxblur: 0.015
    },
    menu_chromatic: {
      enabled: true,
      maxOffsetX: 0.004,
      maxOffsetY: 0.002,
      velocityScale: 1.8,
      transitionVelocityScale: 0.8,
      radialModulation: true,
      modulationOffset: 0.15,
      smoothing: 0.18,
      applyDuringTransition: true
    },
    menu_floor: {
      enabled: true,
      floorY: -8.05,
      floorSize: 150,
      shadowWidth: 18.0,
      shadowDepth: 32.0,
      shadowCenterZ: 1.0,
      shadowFar: 10.0,
      rtSize: 1024,
      shadow_min_dist: 0.05, // 벽면 최대 선명도 기준 거리 (m)
      shadow_max_dist: 3.6,  // 이 거리 이상 떨어진 유리판은 Contact Shadow 완전 소멸 (m)
      shadow_blur: 0.5,
      shadow_blur_min: 0.12,
      shadow_blur_max: 2.6,
      shadow_blur_falloff: 1.15,
      shadow_falloff: 1.35,
      shadow_perspective_scale: 0.08,
      shadow_perspective_scale_x: 0.08, // 좌우(폭) 퍼짐 정도 (클수록 좌우로 넓어짐)
      shadow_perspective_scale_z: 0.08, // 위아래(높이) 퍼짐 정도 (클수록 위아래로 넓어짐)
      shadow_darkness: 1.0,
      shadow_opacity: 0.16,
      shadow_color: '#bdd3d3', // Contact Shadow 색상 (CSS 변수 var(--color-...) 또는 hex 지정 가능)
      plane_color: 'var(--color-bg)',
      plane_opacity: 1.0,
      caustics: { ...DEFAULT_MENU_CAUSTICS_CONFIG }
    } as MenuFloorConfig,
    // ==========================================
    // [1] 뷰어 모드 파츠 선택 전용 아웃라인 설정
    // ==========================================
    viewer_outline: {
      edgeStrength: 10.0, // [기본 두께/강도] 뷰어 모드 파츠 외곽선 기본 강도
      refZoom: 100,       // [기준 줌 배율] 100% 줌일 때 1.0x 배율 적용
      minClamp: 0.3,      // [최소 배율] 줌아웃 시 축소 한계값 (0.3 = 30%)
      maxClamp: 3.0,      // [최대 배율] 줌인 시 확대 한계값 (3.0 = 300%)
      pulsePeriod: 2.0,   // [펄스 주기] 깜빡임 주기 (초 단위, 0이면 정적 고정)
      visibleEdgeColor: "var(--color-secondary)", // 외곽선 색상
      hiddenEdgeColor: "var(--color-primary)",  // 가려진 에지 색상
      xRay: true          // 가려진 파츠 투시 표시 여부 (true 권장)
    },

    // ==========================================
    // [2] 메뉴 모드 유리판 호버 전용 아웃라인 설정
    // ==========================================
    menu_outline: {
      edgeStrength: 50.0, // [기본 두께/강도] 현재 25.0으로 상향 (더 두껍게 하려면 35.0, 50.0 등으로 올리세요)
      minClamp: 0.3,      // [최소 배율] 나선 뒤쪽 멀리 있는 카드의 최소 두께 배율 (0.3 = 30%)
      maxClamp: 3.0,      // [최대 배율] 카메라와 가장 가까울 때 적용되는 최대 두께 배율 (3.0 = 300%)
      refDist: 2.0,       // [기준 거리] 정면 활성 카드와 카메라의 거리 (2.0m, 이 거리일 때 1.0x 배율)
      pulsePeriod: 2.0,   // [펄스 주기] 깜빡임 주기 (초 단위, 0이면 정적 고정)
      visibleEdgeColor: "var(--color-secondary)", // 외곽선 색상
      hiddenEdgeColor: "var(--color-light)", // 가려진 에지 색상
      xRay: false         // 앞뒷면 투시 비침 방지 (false 권장)
    },
    glitch: {
      enabled: true,
      duration: 0.2,
      mode: 'mild'
    },
    led: { ...DEFAULT_LED_CONFIG }
  }
};