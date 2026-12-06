import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

const iconClasses = {
  ArrowLeft: 'arrow-left',
  ArrowRight: 'arrow-right',
  Box: 'box-seam',
  CalendarDays: 'calendar3',
  Check: 'check2',
  CheckCircle2: 'check-circle',
  ChevronRight: 'chevron-right',
  Clipboard: 'clipboard',
  Clock3: 'clock',
  Edit3: 'pencil',
  FileText: 'file-earmark-text',
  Home: 'house',
  Info: 'info-circle',
  LineChart: 'graph-up',
  MapPin: 'geo-alt',
  MessageCircle: 'chat-dots',
  Phone: 'telephone',
  Plus: 'plus',
  ShieldCheck: 'shield-check',
  Sparkles: 'stars',
  Star: 'star-fill',
  Trash2: 'trash3',
  Truck: 'truck',
  Upload: 'upload',
  X: 'x-lg',
  ThreeDots: 'three-dots'
};

const createIcon = name => function BootstrapIcon({ size = 18, className = '', style, ...props }) {
  return <i
    {...props}
    className={`bi bi-${iconClasses[name]} app-icon ${className}`.trim()}
    style={{ fontSize: `${size}px`, ...style }}
    aria-hidden="true"
  />;
};

export const ArrowLeft = createIcon('ArrowLeft');
export const ArrowRight = createIcon('ArrowRight');
export const Box = createIcon('Box');
export const CalendarDays = createIcon('CalendarDays');
export const Check = createIcon('Check');
export const CheckCircle2 = createIcon('CheckCircle2');
export const ChevronRight = createIcon('ChevronRight');
export const Clipboard = createIcon('Clipboard');
export const Clock3 = createIcon('Clock3');
export const Edit3 = createIcon('Edit3');
export const FileText = createIcon('FileText');
export const Home = createIcon('Home');
export const Info = createIcon('Info');
export const LineChart = createIcon('LineChart');
export const MapPin = createIcon('MapPin');
export const MessageCircle = createIcon('MessageCircle');
export const Phone = createIcon('Phone');
export const Plus = createIcon('Plus');
export const ShieldCheck = createIcon('ShieldCheck');
export const Sparkles = createIcon('Sparkles');
export const Star = createIcon('Star');
export const Trash2 = createIcon('Trash2');
export const Truck = createIcon('Truck');
export const Upload = createIcon('Upload');
export const X = createIcon('X');
export const ThreeDots = createIcon('ThreeDots');
