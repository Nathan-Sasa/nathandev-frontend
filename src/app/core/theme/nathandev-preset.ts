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
        }
    }
});