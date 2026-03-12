import {
  Award,
  Users,
  Globe,
  Factory,
  Cog,
  Truck,
  Shield,
  Building2,
  Car,
  Construction,
  Zap,
  Fuel,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Target,
  TrendingUp,
  Eye,
  Phone,
  Mail,
  MapPin,
  Clock,
  Linkedin,
  Twitter,
  Facebook,
} from 'lucide-react';

const map = {
  Award,
  Users,
  Globe,
  Factory,
  Cog,
  Truck,
  Shield,
  Building2,
  Car,
  Construction,
  Zap,
  Fuel,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Target,
  TrendingUp,
  Eye,
  Phone,
  Mail,
  MapPin,
  Clock,
  Linkedin,
  Twitter,
  Facebook,
};

function Icon({ name, className }) {
  const Comp = map[name];
  if (!Comp) {
    return null;
  }
  return <Comp className={className} />;
}

export default Icon;
