export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  colorType: 'blue' | 'yellow' | 'sky' | 'green' | 'purple' | 'red' | 'orange' | 'teal' | 'indigo' | 'more';
}

export interface AIToolItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  theme: 'blue' | 'purple' | 'pink';
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  isActive?: boolean;
}