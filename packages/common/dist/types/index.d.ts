export interface AppConfig {
    appName: string;
    theme: {
        primary: ColorPalette;
        secondary: ColorPalette;
    };
    landingPage: LandingPageConfig;
    auth: AuthConfig;
    navigation: NavigationConfig;
}
export interface ColorPalette {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
}
export interface LandingPageConfig {
    hero: HeroConfig;
    stats: StatsConfig;
    features: FeaturesConfig;
    testimonials: TestimonialsConfig;
}
export interface HeroConfig {
    badge: string;
    title: {
        line1: string;
        line2: string;
    };
    description: string;
    cta: {
        primary: string;
        secondary: string;
    };
}
export interface StatsConfig {
    title: string;
    items: Array<{
        number: string;
        label: string;
    }>;
}
export interface FeaturesConfig {
    title: string;
    subtitle: string;
    items: Array<{
        icon: string;
        title: string;
        description: string;
    }>;
}
export interface TestimonialsConfig {
    title: string;
    subtitle: string;
    items: Array<{
        name: string;
        role: string;
        content: string;
        rating: number;
    }>;
}
export interface AuthConfig {
    login: AuthPageConfig;
    signup: AuthPageConfig;
    forgotPassword: ForgotPasswordConfig;
}
export interface AuthPageConfig {
    title: string;
    subtitle: string;
    forgotPasswordText?: string;
    noAccountText?: string;
    signupLinkText?: string;
    hasAccountText?: string;
    loginLinkText?: string;
}
export interface ForgotPasswordConfig {
    title: string;
    subtitle: string;
    backToLoginText: string;
}
export interface NavigationConfig {
    beforeLogin: NavItem[];
    afterLogin: NavItem[];
}
export interface NavItem {
    label: string;
    path: string;
    type: 'link' | 'dropdown' | 'button';
    children?: NavItem[];
}
