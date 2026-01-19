
import { ModuleInfo } from './types';

export const CERTIFICATE_DATA = {
  name: "ORGANIZACIÓN Y GESTIÓN DE ALMACENES",
  code: "COML0309",
  family: "Comercio y Marketing",
  level: 3,
  duration: 390,
  modules: [
    {
      id: "mf1014",
      code: "MF1014_3",
      name: "Organización de almacenes",
      hours: 140,
      description: "Diseño, gestión de equipos y seguridad en el entorno del almacén.",
      units: [
        { id: "uf0926", code: "UF0926", name: "Diseño y organización del almacén", hours: 80, content: ["Layout", "Flujos", "Costes"] },
        { id: "uf0927", code: "UF0927", name: "Gestión del equipo de trabajo", hours: 30, content: ["Liderazgo", "Motivación", "Conflictos"] },
        { id: "uf0928", code: "UF0928", name: "Seguridad y prevención de riesgos", hours: 30, content: ["Normativa", "EPIs", "Ergonomía"] }
      ]
    },
    {
      id: "mf1015",
      code: "MF1015_2",
      name: "Gestión de las operaciones de almacenaje",
      hours: 110,
      description: "Gestión de pedidos, stock y control de entradas/salidas.",
      units: [
        { id: "uf0929", code: "UF0929", name: "Gestión de pedidos y stock", hours: 80, content: ["Inventarios", "Picking", "SGA"] }
      ]
    },
    {
      id: "mf1005",
      code: "MF1005_3",
      name: "Optimización de la cadena logística",
      hours: 90,
      description: "Colaborar en la optimización de flujos y costes logísticos.",
      units: []
    }
  ]
};
