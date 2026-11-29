import { definePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

export const NathandevPreset = definePreset(Aura, {
    primitive: {
        corail: {
            50: '#FFF5F1',
            100: '#FDE9E3',
            200: '#FAD1C7',
            300: '#F5B3A5',
            400: '#EC947F',
            500: '#E88970',
            600: '#C96852',
            700: '#B85C49',
            800: '#984B3C',
            900: '#7D3E33',
            950: '#43201B'
        },
        teal: {
            50: '#EFFAF8',
            100: '#D7F2EE',
            200: '#B2E5DE',
            300: '#83D2C8',
            400: '#4DB8AB',
            500: '#287C78',
            600: '#226B68',
            700: '#205653',
            800: '#1D4543',
            900: '#1A3938',
            950: '#0D2222'
        }
    },
    semantic: {
        primary: {
            50: '{corail.50}',
            100: '{corail.100}',
            200: '{corail.200}',
            300: '{corail.300}',
            400: '{corail.400}',
            500: '{corail.500}',
            600: '{corail.600}',
            700: '{corail.700}',
            800: '{corail.800}',
            900: '{corail.900}',
            950: '{corail.950}'
        },
        secondary: {
            50: '{teal.50}',
            100: '{teal.100}',
            200: '{teal.200}',
            300: '{teal.300}',
            400: '{teal.400}',
            500: '{teal.500}',
            600: '{teal.600}',
            700: '{teal.700}',
            800: '{teal.800}',
            900: '{teal.900}',
            950: '{teal.950}'
        },
        colorScheme: {
            light : {

            }
        }
    },
    components: {
        button: {
            colorScheme: {
                light: {
                    text: {
                        success: {
                            color: '{teal.600}',
                            hoverBackground: '{teal.50}',
                            activeBackground: '{teal.100}',
                        },
                        warn: {
                            color: '{gold.600}',
                            hoverBackground: '{gold.50}',
                            activeBackground: '{gold.100}',
                        },
                        danger: {
                            color: '{dangers.500}',
                        }
                    },
                    outlined: {
                        success: {
                            color: '{teal.600}',
                            borderColor: '{teal.600}',
                            hoverBackground: '{teal.50}',
                            activeBackground: '{teal.100}',
                        },
                        // info: {
                        //     color: '{warning.500}',
                        //     borderColor: '{waring.500}',
                        //     hoverBackground: '{gold.50}',
                        //     activeBackground: '{gold.100}',
                        // },
                        danger: {
                            color: '{dangers.500}',
                            borderColor: '{dangers.500}',
                            hoverBackground: '{primary.50}',
                            activeBackground: '{primary.100}',
                        }
                    },
                    root: {
                        borderRadius: '8px',
                        secondary: {
                            color: '#202936',
                            // hoverColor: '#F7F2EC',
                            // activeColor: '#F7F2EC',
                            // background: '{teal.700}',
                            borderColor: '#E3E7EC',
                            // hoverBackground: '{teal.800}',
                            // hoverBorderColor: '{teal.800}',
                            // activeBackground: '{teal.900}',
                            // activeBorderColor: '{teal.900}',
                        },
                        success: {
                            background: '{teal.600}',
                            borderColor: '{teal.600}',
                            hoverBackground: '{teal.700}',
                            hoverBorderColor: '{teal.700}',
                            activeBackground: '{teal.800}',
                            activeBorderColor: '{teal.800}',
                        },
                        warn: {
                            background: '{warning.500}',
                            borderColor: '{warning.500}',
                            hoverBackground: '{gold.500}',
                            hoverBorderColor: '{gold.500}',
                            activeBackground: '{gold.600}',
                            activeBorderColor: '{gold.600}',
                        },
                        danger: {
                            background: '{dangers.500}',
                            borderColor: '{dangers.500}',
                            hoverBackground: '{gold.700}',
                            hoverBorderColor: '{gold.700}',
                            activeBackground: '{gold.800}',
                            activeBorderColor: '{gold.800}',
                        },
                        // info: {
                        //     background: '{gold.600}',
                        //     borderColor: '{gold.600}',
                        //     hoverBackground: '{gold.700}',
                        //     hoverBorderColor: '{gold.700}',
                        //     activeBackground: '{gold.800}',
                        //     activeBorderColor: '{gold.800}',
                        // }
                    }
                },
                dark: {
                    text: {
                        success: {
                            color: '{teal.600}',
                            hoverBackground: '{teal.950}',
                            activeBackground: '{teal.900}',
                        },
                        warn: {
                            color: '{gold.600}',
                            hoverBackground: '{gold.950}',
                            activeBackground: '{gold.900}',
                        },
                        danger: {
                            color: '{dangers.500}',
                        }
                    },
                    outlined: {
                        success: {
                            color: '{teal.600}',
                            borderColor: '{teal.600}',
                            hoverBackground: '{teal.950}',
                            activeBackground: '{teal.900}',
                        },
                        // info: {
                        //     color: '{warning.500}',
                        //     borderColor: '{waring.500}',
                        //     hoverBackground: '{gold.950}',
                        //     activeBackground: '{gold.900}',
                        // },
                        danger: {
                            color: '{dangers.500}',
                            borderColor: '{dangers.500}',
                            hoverBackground: '{primary.950}',
                            activeBackground: '{primary.900}',
                        }
                    },
                    root: {
                        borderRadius: '8px',
                        secondary: {
                            color: '#F1F3F6',
                            // hoverColor: '#F7F2EC',
                            // activeColor: '#F7F2EC',
                            // background: '{teal.700}',
                            borderColor: '#303846',
                            // hoverBackground: '{teal.800}',
                            // hoverBorderColor: '{teal.800}',
                            // activeBackground: '{teal.900}',
                            // activeBorderColor: '{teal.900}',
                        },
                        success: {
                            color: '#F7F2EC',
                            hoverColor: '#F7F2EC',
                            activeColor: '#F7F2EC',
                            background: '{teal.700}',
                            borderColor: '{teal.700}',
                            hoverBackground: '{teal.800}',
                            hoverBorderColor: '{teal.800}',
                            activeBackground: '{teal.900}',
                            activeBorderColor: '{teal.900}',
                        },
                        warn: {
                            color: '#F7F2EC',
                            hoverColor: '#F7F2EC',
                            activeColor: '#F7F2EC',
                            background: '{warning.500}',
                            borderColor: '{warning.500}',
                            hoverBackground: '{gold.500}',
                            hoverBorderColor: '{gold.500}',
                            activeBackground: '{gold.600}',
                            activeBorderColor: '{gold.600}',
                        },
                        danger: {
                            color: '#F7F2EC',
                            hoverColor: '#F7F2EC',
                            activeColor: '#F7F2EC',
                            background: '{dangers.500}',
                            borderColor: '{dangers.500}',
                            hoverBackground: '{gold.700}',
                            hoverBorderColor: '{gold.700}',
                            activeBackground: '{gold.800}',
                            activeBorderColor: '{gold.800}',
                        },
                        // info: {
                        //     color: '#F7F2EC',
                        //     hoverColor: '#F7F2EC',
                        //     activeColor: '#F7F2EC',
                        //     background: '{gold.600}',
                        //     borderColor: '{gold.600}',
                        //     hoverBackground: '{gold.700}',
                        //     hoverBorderColor: '{gold.700}',
                        //     activeBackground: '{gold.800}',
                        //     activeBorderColor: '{gold.800}',
                        // }
                    }
                }

            }
        }
    }
});