
import React from 'react';
import { 
  Cpu, Laptop, Monitor, Network, Wifi, Server, Database, 
  ShieldAlert, Code, Video, Zap, Printer, LineChart, Users,
  Waves, Flame, Thermometer, Eraser, MousePointer2, Microscope
} from 'lucide-react';
import { ServiceCardProps, WikiItem, BrandCase, ToolItem } from './types';

export const SERVICES: ServiceCardProps[] = [
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Microeletrônica",
    color: 'cyan',
    items: ["BGA Reballing (GPU/CPU)", "Substituição de MOSFETs", "Reparo de trilhas rompidas", "Reparo de Conector de Carga", "Reset de Senha BIOS"]
  },
  {
    icon: <Laptop className="w-8 h-8" />,
    title: "Técnica de Notebooks",
    color: 'pink',
    items: ["Limpeza Térmica Profunda", "Troca de Pasta Térmica/Líquida", "Substituição de Telas", "Reparo de Teclados", "Reconstrução de Baterias"]
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: "Manutenção Desktop",
    color: 'purple',
    items: ["Montagem e Upgrade PCs", "Overclock Estável", "Troca de Fontes ATX/SFX", "Hardware Troubleshooting", "Workstations de Alta Performance"]
  },
  {
    icon: <Network className="w-8 h-8" />,
    title: "Cabeamento",
    color: 'blue',
    items: ["Certificação Cat6/Cat6A", "Splicing de Fibra Óptica", "Organização de Racks TIA", "Instalação Patch Panels", "Labeling Profissional"]
  },
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Redes Wi-Fi",
    color: 'cyan',
    items: ["Projetos Wi-Fi 6/6E", "Heatmaps (Cobertura)", "APs Enterprise", "Captive Portals", "Otimização de Canais"]
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: "Datacenter",
    color: 'pink',
    items: ["Virtualização (Proxmox/ESXi)", "Active Directory & LDAP", "Gestão GPO", "Monitoramento Zabbix", "Configuração de Storages"]
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Forense de Dados",
    color: 'purple',
    items: ["Recuperação de HDs Mecânicos", "SSDs Danificados", "Reconstrução RAID", "Imagem Forense Bit-a-Bit", "Data Shredding Seguro"]
  },
  {
    icon: <ShieldAlert className="w-8 h-8" />,
    title: "Cibersegurança",
    color: 'blue',
    items: ["Firewalls (Fortinet/pfsense)", "Endpoint Security", "VPN Site-to-Site", "Server Hardening", "Vulnerability Assessment"]
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Sistemas & Dev",
    color: 'cyan',
    items: ["Instalação de ERPs", "Configuração PDV/SAT", "Integrações de API", "Scripts Python/Bash", "DB Tuning"]
  }
];

export const WIKI_ITEMS: WikiItem[] = [
  { term: "BGA REBALLING", definition: "Substituição das esferas de solda de chips gráficos ou processadores." },
  { term: "RAID 10", definition: "Fusão de RAID 0 e RAID 1 para máxima performance e redundância." },
  { term: "VLAN", definition: "Segmentação de rede lógica em infraestrutura física de switches." },
  { term: "PROXMOX", definition: "Plataforma de virtualização open-source baseada em KVM e LXC." },
  { term: "MOSFET", definition: "Componente crucial de regulação de tensão na placa-mãe (VRM)." },
  { term: "LATÊNCIA", definition: "Atraso temporal na transmissão de dados, crucial para performance." },
  { term: "HARDENING", definition: "Processo de fortificar sistemas contra ataques cibernéticos." },
  { term: "HEATMAP", definition: "Mapeamento térmico ou de sinal para identificar pontos cegos de Wi-Fi." }
];

export const BRAND_CASES: BrandCase[] = [
  { name: "Governo do RS", description: "Técnico Volante N3 / Projetos Simpress HP." },
  { name: "McDonald's", description: "Suporte Crítico PDV, CFTV e Automação." },
  { name: "Receita Federal", description: "Técnico Residente - Infraestrutura N3." },
  { name: "Polícia Civil RS", description: "Técnico Volante / Recuperação de Hardware." },
  { name: "Localiza", description: "Rollout de sistemas e atualização de infra." },
  { name: "BarraShoppingSul", description: "Atendimento especializado em lojas âncoras." },
  { name: "Hospital Humaniza", description: "Arquitetura de backup centralizada NAS." },
  { name: "Rede Zaffari", description: "Suporte de Infraestrutura e Redes." }
];

export const LAB_TOOLS: ToolItem[] = [
  { icon: <Waves className="text-cyan-400" />, name: "Osciloscópio", desc: "Sinais em tempo real." },
  { icon: <Flame className="text-pink-400" />, name: "Estação BGA", desc: "Reballing controlado." },
  { icon: <Thermometer className="text-purple-400" />, name: "Câmera Térmica", desc: "Detecção de curtos." },
  { icon: <Eraser className="text-blue-400" />, name: "Ultrassom", desc: "Limpeza de oxidação." },
  { icon: <MousePointer2 className="text-cyan-400" />, name: "Multímetro", desc: "Precisão milimétrica." },
  { icon: <Microscope className="text-pink-400" />, name: "Microscópio", desc: "Inspeção SMD." }
];
