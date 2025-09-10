import sysDesignPrepConfig from '../config/sysDesignPrepConfig.json';
import textStoryConfig from '../config/textStoryConfig.json';
let cachedConfig = null;
export const loadAppConfig = async (configFileName = 'sysDesignPrepConfig.json') => {
    console.log('loadAppConfig called with:', configFileName);
    if (cachedConfig) {
        console.log('Returning cached config');
        return cachedConfig;
    }
    try {
        console.log('Loading config...');
        // Use static imports instead of dynamic imports
        let config;
        switch (configFileName) {
            case 'sysDesignPrepConfig.json':
                console.log('Using sysDesignPrepConfig');
                config = sysDesignPrepConfig;
                break;
            case 'textStoryConfig.json':
                console.log('Using textStoryConfig');
                config = textStoryConfig;
                break;
            default:
                throw new Error(`Unknown config file: ${configFileName}`);
        }
        console.log('Config loaded successfully:', config);
        cachedConfig = config;
        return config;
    }
    catch (error) {
        console.error('Error loading app config:', error);
        console.log('Returning default config as fallback');
        // Return default config as fallback
        return getDefaultConfig();
    }
};
const getDefaultConfig = () => ({
    appName: 'Imagination App',
    theme: {
        primary: {
            50: '#ecfdf5',
            100: '#d1fae5',
            200: '#a7f3d0',
            300: '#6ee7b7',
            400: '#34d399',
            500: '#10b981',
            600: '#059669',
            700: '#047857',
            800: '#065f46',
            900: '#064e3b'
        },
        secondary: {
            50: '#f0fdfa',
            100: '#ccfbf1',
            200: '#99f6e4',
            300: '#5eead4',
            400: '#2dd4bf',
            500: '#14b8a6',
            600: '#0d9488',
            700: '#0f766e',
            800: '#115e59',
            900: '#134e4a'
        }
    },
    landingPage: {
        hero: {
            badge: 'Welcome to Imagination',
            title: {
                line1: 'Build Amazing',
                line2: 'Applications'
            },
            description: 'Create and deploy applications with our powerful platform.',
            cta: {
                primary: 'Get Started',
                secondary: 'Learn More'
            }
        },
        stats: {
            title: 'Trusted by Developers',
            items: [
                { number: '1K+', label: 'Users' },
                { number: '100+', label: 'Projects' },
                { number: '99%', label: 'Satisfaction' }
            ]
        },
        features: {
            title: 'Everything You Need',
            subtitle: 'Powerful features for modern development',
            items: [
                {
                    icon: 'BookOpen',
                    title: 'Easy to Use',
                    description: 'Intuitive interface for all skill levels'
                }
            ]
        },
        testimonials: {
            title: 'What Users Say',
            subtitle: 'Join our community',
            items: [
                {
                    name: 'John Doe',
                    role: 'Developer',
                    content: 'Great platform!',
                    rating: 5
                }
            ]
        }
    },
    auth: {
        login: {
            title: 'Welcome Back',
            subtitle: 'Sign in to your account',
            noAccountText: "Don't have an account?",
            signupLinkText: 'Sign up'
        },
        signup: {
            title: 'Create Account',
            subtitle: 'Join our community',
            hasAccountText: 'Already have an account?',
            loginLinkText: 'Sign in'
        },
        forgotPassword: {
            title: 'Reset Password',
            subtitle: 'Enter your email address',
            backToLoginText: 'Back to login'
        }
    },
    navigation: {
        beforeLogin: [
            { label: 'Home', path: '/', type: 'link' },
            { label: 'About', path: '/about', type: 'link' }
        ],
        afterLogin: [
            { label: 'Dashboard', path: '/dashboard', type: 'link' },
            { label: 'Profile', path: '/profile', type: 'link' }
        ]
    }
});
