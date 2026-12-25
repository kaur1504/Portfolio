const v=n=>`rgb(var(--${n}) / <alpha-value>)`
export default {content:['./index.html','./src/**/*.{js,jsx}'],theme:{extend:{colors:{bg:v('bg'),card:v('card'),ink:v('ink'),mute:v('mute'),line:v('line'),blue:v('blue')},fontFamily:{sans:['Manrope','system-ui','sans-serif']}}}}
