
export enum ContractType {
  ADMINISTRADORA = 'Administradora Country',
  IMAGENES = 'Imágenes Diagnósticas del Country'
}

export interface SecurityRequirement {
  label: string;
  id: keyof SecuritySystems;
}

export interface SecurityItemState {
  enabled: boolean;
  quantity: number;
}

export interface SecuritySystems {
  fireDetection: SecurityItemState;
  strobeSiren: SecurityItemState;
  manualStations: SecurityItemState;
  smokeDetectors: SecurityItemState;
  securityCameras: SecurityItemState;
  accessControl: SecurityItemState;
  alarmSystems: SecurityItemState;
}

export interface InspectionRecord {
  id: string;
  date: string;
  contract: ContractType;
  sede: string;
  floor: string;
  area: string;
  photo?: string; // Base64
  securitySystems: SecuritySystems;
  createdAt: number;
}

export const SEDES_MAP: Record<ContractType, string[]> = {
  [ContractType.ADMINISTRADORA]: [
    'EDIFICIO CARRERA 15',
    'EDIFICIO CARRERA 16',
    'CENTRO DE DIAGNOSTICO NUEVO',
    'CENTRO DE DIAGNOSTICO ANTIGUO',
    'EDIFICIO SAN SEBASTIAN DEL COUNTRY',
    'EDIFICIO UNIDAD MEDICA DEL COUNTRY',
    'EDIFICIO ALMIRANTE COLON',
    'CENTRO DE CONTROL DE CANCER',
    'EDIFICIO OPERACIONES',
    'EDIFICIO UNIDAD MEDICA NUEVA CLINICA DEL COUNTRY',
    'EDIFICIO SAENZ',
    'COLMEDICA CALLE 93',
    'EDIFICIO OFICINAS ADMINISTRATIVAS CALLE 85'
  ],
  [ContractType.IMAGENES]: [
    'BELLA SUIZA',
    'CLINICA DEL COUNTRY',
    'RESONANSIA MAGNETICA DEL COUNTRY / COUNTRY SCAN',
    'CLINICA LA COLINA',
    'EDIFICIO ALMIRANTE COLON'
  ]
};

export const FLOORS_LIST = [
  'SOTANO 3',
  'SOTANO 2',
  'SOTANO 1',
  'PISO 1',
  'PISO 2',
  'PISO 3',
  'PISO 4',
  'PISO 5',
  'PISO 6',
  'PISO 7',
  'PISO 8',
  'PISO 9',
  'TERRAZA',
  'OTRO'
];

export const AREAS_LIST = [
  'ADMISIONES ADULTOS', 'ADMISIONES DE CONSULTA EXTERNA', 'ADMISIONES HOSPITALIZACIÓN', 
  'ADMISIONES PEDIATRIA', 'ALMACEN DE FARMACIA', 'ALMACEN DE MANTENIMIENTO', 
  'ANESTESIOLOGIA', 'BARIATRICA', 'CAFETERIA', 'CAJA - FACTURACIÓN', 
  'CENTRAL DE DILUSIÓN', 'CENTRAL DE ESTERILIZACIÓN', 'CENTRAL DE RESIDUOS', 
  'CENTRO DE ONCOLOGIA', 'CIRUGIA AMBULATORIA', 'CIRUGIA DE MANO', 'CIRUGIA GENERAL', 
  'CIRUGIA OBSTETRICA (UCO)', 'CONSULTA EXTERNA', 'CONSULTA RECIEN NACIDO', 
  'CONSULTORIOS', 'DERMATOLOGIA', 'FACTURACIÓN', 'FACTURACIÓN URGENCIAS', 
  'FARMACIA', 'FARMACIA DE ONCOLOGIA', 'GASTRO', 'GINECOLOGIA', 
  'HDRATACIÓN URGENCIAS AULTOS', 'HEMATOLOGIA', 'HOSPITALIZACIÓN', 
  'HOSPITALIZACION MATERNA', 'HOSPITALIZACIÓN PEDIATRICA', 'IMÁGENES DIAGNOSTICAS', 
  'INFORMACIÓN', 'LABORATORIO', 'LOBBY', 'MAXILOFACIAL', 'MEDICINA INTERNA', 
  'OBSERVACIÓN ADULTOS', 'OBSERVACION PEDIATRICA', 'OBSTETRICIA', 'OFICINA', 'OMA', 
  'PARQUEADERO VEHICULOS', 'PATOLOGIA', 'PEDIATRIA', 'PREPARACIÓN', 'RAYOS X', 
  'REANIMACIÓN', 'REFERENCIA Y CONTRAREFERENCIA', 'SALA DE ESPERA', 
  'SALA DE REUNIONES', 'SALA ERA', 'SUMINISTROS', 'TERAPIA FISICA', 
  'TERAPIA RESPIRATORIA', 'TERRAZA', 'UCI ADULTOS', 'UCI NEONATAL', 
  'UCI PEDIATRICA', 'URGENCIAS ADULTOS', 'URGENCIAS PEDIATRICAS', 
  'UROLOGIA', 'VESTIERES', 'OTRA'
];

export const SECURITY_ITEMS: SecurityRequirement[] = [
  { label: 'Detección de Incendio', id: 'fireDetection' },
  { label: 'Sirenas de Estrobo', id: 'strobeSiren' },
  { label: 'Estaciones Manuales', id: 'manualStations' },
  { label: 'Detectores de Humo', id: 'smokeDetectors' },
  { label: 'Cámaras de Seguridad', id: 'securityCameras' },
  { label: 'Control de Acceso', id: 'accessControl' },
  { label: 'Sistemas de Alarma', id: 'alarmSystems' },
];
