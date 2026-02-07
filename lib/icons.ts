// File: lib/icons.ts
// Created: 2024-11-30
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Centralized Icon System
// CHANGES v1.4.0: Added Tag icon for cart discount code input
// CHANGES v1.3.0: Added ShoppingBag icon for cart system
// CHANGES v1.2.0: Added MessageSquareHeart for brand logo animation
// CHANGES v1.1.0: Added missing foundation icons (ShieldCheck, Compass, HeartHandshake, Telescope)
// CRITICAL: All icons used site-wide must be exported from this file.
// This ensures consistency and makes global icon changes trivial.
// Import icons like: import { Heart, Menu, Shield, ShoppingBag, Tag } from '@/lib/icons'
export {
  // ==========================================
  // NAVIGATION
  // ==========================================
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Home,
  
  // ==========================================
  // BRANDING
  // ==========================================
  MessageSquareHeart,  // Brand logo icon (header)
  
  // ==========================================
  // PRODUCTS & FEATURES
  // ==========================================
  Heart,           // Intimacy, FlipRelationships
  BookOpen,        // FlipJournal
  Sparkles,        // Playfulness, FlipGames
  MessageCircle,   // Communication
  Mic,             // Voice recording
  Volume2,         // Audio controls
  Play,            // Media playback
  Pause,           // Media pause
  
  // ==========================================
  // E-COMMERCE
  // ==========================================
  ShoppingBag,     // Cart icon
  Tag,             // Discount code / pricing tag
  
  // ==========================================
  // USER ACTIONS
  // ==========================================
  Plus,
  Minus,
  Settings,
  User,
  LogOut,
  LogIn,
  Edit,
  Edit2,
  Trash2,
  Check,
  Copy,
  Download,
  Upload,
  Search,
  Filter,
  Share2,
  RefreshCw,
  
  // ==========================================
  // STATUS & FEEDBACK
  // ==========================================
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Info,
  Loader2,         // Loading spinner
  XCircle,
  HelpCircle,
  
  // ==========================================
  // 12 RELATIONSHIP FOUNDATIONS (Official)
  // ==========================================
  Shield,          // Trust
  ShieldCheck,     // Safety
  Compass,         // Integrity
  Eye,             // Honesty
  Lightbulb,       // Emotional Intelligence
  Award,           // Respect
  Target,          // Boundaries
  Smile,           // Humor
  Telescope,       // Vision
  // Note: Sparkles (Playfulness), Heart (Intimacy), MessageCircle (Communication) already exported above
  
  // Legacy foundation icons (from old config - keep for compatibility)
  Users,           // Old: Communication (now MessageCircle)
  Lock,            // Old: Boundaries (now Target)
  Brain,           // Old: Emotional Intelligence (was HeartHandshake, now Lightbulb)
  HeartHandshake,  // Old: Emotional Intelligence (replaced by Lightbulb)
  Handshake,       // Old: Respect (now Award)
  Laugh,           // Old: Playfulness/Humor (now Sparkles/Smile)
  
  // ==========================================
  // CONTENT & MEDIA
  // ==========================================
  Image,
  FileText,
  File,
  Folder,
  Calendar,
  Clock,
  Mail,
  Phone,
  Link,
  ExternalLink,
  
  // ==========================================
  // UI ELEMENTS
  // ==========================================
  MoreVertical,
  MoreHorizontal,
  Star,
  StarHalf,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  TrendingDown,
  BarChart,
  PieChart,
  Activity,
  Zap,
  
  // ==========================================
  // SPECIAL
  // ==========================================
  Crown,           // Premium features
  Unlock,          // Unlocked content
  Gift,            // Gifts, rewards
  // Note: Lock moved to legacy foundations section
  
} from 'lucide-react';
// Type exports for TypeScript support
export type { LucideIcon } from 'lucide-react';
