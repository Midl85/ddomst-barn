import {
  Gamepad2, Volume2, VolumeX, Star, House, Hammer, Drill, PaintRoller, HardHat, Gift, Ticket, ArrowRight, ArrowUp, Menu, Combine, Columns2, Rows2, Redo2, PencilRuler, Search, Trees, Leaf, Snowflake, Sparkles, ChevronLeft, ChevronRight, RotateCw, Trash2, LayoutGrid, Moon, Camera, RotateCcw, Share2, Download, Box, Scan, Maximize, Minimize, Focus, Plus, Minus, Check,
  ChevronDown, ChevronUp, BedDouble, Layers, X, Link2, Copy, ExternalLink, MoveHorizontal, Mouse,
  Printer, Ruler, Rotate3D, Play, Pause, Sun, ArrowUpRight, CircleHelp, LayoutDashboard, FileDown, Info, SlidersHorizontal, ImageDown, Undo2
} from 'lucide'

const icons={Gamepad2, Volume2, VolumeX, Star, House, Hammer, Drill, PaintRoller, HardHat, Gift, Ticket, ArrowRight, ArrowUp, Menu, Combine, Columns2, Rows2, Redo2, PencilRuler, Search,Trees,Leaf,Snowflake,Sparkles,ChevronLeft,ChevronRight,RotateCw,Trash2,LayoutGrid,Moon,Camera,RotateCcw,Share2,Download,Box,Scan,Maximize,Minimize,Focus,Plus,Minus,Check,ChevronDown,ChevronUp,BedDouble,Layers,X,Link2,Copy,ExternalLink,Mouse,MoveHorizontal,Printer,Ruler,Rotate3D,Play,Pause,Sun,ArrowUpRight,CircleHelp,LayoutDashboard,FileDown,Info,SlidersHorizontal,ImageDown,Undo2}
const lines={
  facade:'M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8',
  roof:'M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13',
  windows:'M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6',
  soffits:'M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20',
  base:'M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9',
  porch:'M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21',
  plan:'M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1',
  area:'M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5'
}
export function icon(name,size=20){
  const inner=lines[name]?'<path d="'+lines[name]+'"/>':icons[name].map(([tag,attr])=>'<'+tag+' '+Object.entries(attr).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>'
}
