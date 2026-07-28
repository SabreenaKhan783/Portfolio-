import React from 'react';
import { motion } from 'framer-motion';

const TechArsenal = () => {
  // Collection of official technologies with their details and official SVGs
  const technologies = [
    {
      name: 'HTML5',
      category: 'Frontend',
      color: '#E44D26',
      glowClass: 'hover:shadow-[0_0_40px_rgba(228,77,38,0.25)] hover:border-[#E44D26]/30',
      iconGlow: 'bg-[#E44D26]/10 text-[#E44D26]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
          <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
          <path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z" />
          <path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z" />
        </svg>
      )
    },
    {
      name: 'CSS3',
      category: 'Frontend',
      color: '#1572B6',
      glowClass: 'hover:shadow-[0_0_40px_rgba(21,114,182,0.25)] hover:border-[#1572B6]/30',
      iconGlow: 'bg-[#1572B6]/10 text-[#1572B6]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z" />
          <path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z" />
          <path fill="#fff" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z" />
          <path fill="#EBEBEB" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z" />
          <path fill="#fff" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z" />
          <path fill="#EBEBEB" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z" />
        </svg>
      )
    },
    {
      name: 'JavaScript',
      category: 'Frontend',
      color: '#F7DF1E',
      glowClass: 'hover:shadow-[0_0_40px_rgba(247,223,30,0.25)] hover:border-[#F7DF1E]/30',
      iconGlow: 'bg-[#F7DF1E]/10 text-[#F7DF1E]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#F7DF1E" d="M0 0h512v512H0z" />
          <path fill="#000" d="M294.1 388.2c.4 19.3 11.9 31.6 33.4 31.6 18.5 0 29.5-9.6 29.5-22.9 0-16-12.3-22-33-31-29.5-12.7-52.6-25.9-52.6-57.9 0-29.1 22-51.7 57.5-51.7 32.3 0 51.3 15.2 55.4 38.6l-29.5 17c-3.3-13.1-12.3-20-25.8-20-15.6 0-24.2 9-24.2 20.1 0 13.9 9.8 19.3 29.9 28.3 32.8 14.3 55.8 28.7 55.8 60.7 0 35.7-27.5 54.9-63.1 54.9-38.5 0-61.9-19.3-64.8-47.5l31.5-18.1zM224 263.5v160.7c0 29.1-16 47.9-46.7 47.9-20.9 0-36.9-9.8-44.3-25.8l27.1-15.6c4.5 9 10.7 14.3 17.6 14.3 9.8 0 15.2-6.6 15.2-18.5V263.5H224z" />
        </svg>
      )
    },
    {
      name: 'React.js',
      category: 'Frontend',
      color: '#61DAFB',
      glowClass: 'hover:shadow-[0_0_40px_rgba(97,218,251,0.25)] hover:border-[#61DAFB]/30',
      iconGlow: 'bg-[#61DAFB]/10 text-[#61DAFB]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      )
    },
    {
      name: 'Next.js',
      category: 'Frontend',
      color: '#FFFFFF',
      glowClass: 'hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:border-white/30',
      iconGlow: 'bg-white/10 text-white',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="90" cy="90" r="90" fill="#000" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
          <path d="M149.508 157.52L69.142 54H54v72h15.142V70.83l71.597 91.688c3.08-1.579 6.04-3.327 8.769-5.198zM126 54h-15.142v72H126V54z" fill="#FFF" />
        </svg>
      )
    },
    {
      name: 'Tailwind CSS',
      category: 'Styling',
      color: '#38BDF8',
      glowClass: 'hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] hover:border-[#38BDF8]/30',
      iconGlow: 'bg-[#38BDF8]/10 text-[#38BDF8]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#38BDF8" d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      )
    },
    {
      name: 'Node.js',
      category: 'Backend',
      color: '#339933',
      glowClass: 'hover:shadow-[0_0_40px_rgba(51,153,51,0.25)] hover:border-[#339933]/30',
      iconGlow: 'bg-[#339933]/10 text-[#0f4f07] dark:bg-[#1f5120]/20 dark:text-[#9ae18b]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="url(#a-node)" d="M66.958.825a6.07 6.07 0 0 0-6.035 0L11.103 29.76c-1.895 1.072-2.96 3.095-2.96 5.24v57.988c0 2.143 1.183 4.167 2.958 5.24l49.82 28.934a6.07 6.07 0 0 0 6.036 0l49.82-28.935c1.894-1.072 2.958-3.096 2.958-5.24V35c0-2.144-1.183-4.167-2.958-5.24z" />
          <path fill="url(#b-node)" d="M116.897 29.76 66.841.825A8.161 8.161 0 0 0 65.302.23L9.21 96.798a6.251 6.251 0 0 0 1.657 1.43l50.057 28.934c1.42.833 3.076 1.072 4.615.595l52.66-96.925a3.702 3.702 0 0 0-1.302-1.072z" />
          <path fill="url(#c-node)" d="M116.898 98.225c1.42-.833 2.485-2.262 2.958-3.81L65.066.108c-1.42-.238-2.959-.119-4.26.715L11.104 29.639l53.606 98.355c.71-.12 1.54-.358 2.25-.715z" />
          <defs>
            <linearGradient id="a-node" x1="34.513" x2="27.157" y1="15.535" y2="30.448" gradientTransform="translate(-129.242 -73.715) scale(6.18523)" gradientUnits="userSpaceOnUse">
              <stop stop-color="#3F873F" />
              <stop offset=".33" stop-color="#3F8B3D" />
              <stop offset=".637" stop-color="#3E9638" />
              <stop offset=".934" stop-color="#3DA92E" />
              <stop offset="1" stop-color="#3DAE2B" />
            </linearGradient>
            <linearGradient id="b-node" x1="30.009" x2="50.533" y1="23.359" y2="8.288" gradientTransform="translate(-129.242 -73.715) scale(6.18523)" gradientUnits="userSpaceOnUse">
              <stop offset=".138" stop-color="#3F873F" />
              <stop offset=".402" stop-color="#52A044" />
              <stop offset=".713" stop-color="#64B749" />
              <stop offset=".908" stop-color="#6ABF4B" />
            </linearGradient>
            <linearGradient id="c-node" x1="21.917" x2="40.555" y1="22.261" y2="22.261" gradientTransform="translate(-129.242 -73.715) scale(6.18523)" gradientUnits="userSpaceOnUse">
              <stop offset=".092" stop-color="#6ABF4B" />
              <stop offset=".287" stop-color="#64B749" />
              <stop offset=".598" stop-color="#52A044" />
              <stop offset=".862" stop-color="#3F873F" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      name: 'Express.js',
      category: 'Backend',
      color: '#EEEEEE',
      glowClass: 'hover:shadow-[0_0_40px_rgba(238,238,238,0.15)] hover:border-white/30',
      iconGlow: 'bg-slate-900/10 dark:bg-white/10 text-white',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75-5.68-8.51-11.95-16.63-18-24.9-.78-1.07-1.59-2.12-2.6-3.45C89 76 81.85 85.2 75.14 94.77c-2.4 3.42-4.92 4.91-9.4 3.7l26.92-36.13L67.6 29.71c4.31-.84 7.29-.41 9.93 3.45 5.83 8.52 12.26 16.63 18.67 25.21 6.45-8.55 12.8-16.67 18.8-25.11 2.41-3.42 5-4.72 9.33-3.46-3.28 4.35-6.49 8.63-9.72 12.88-4.36 5.73-8.64 11.53-13.16 17.14-1.61 2-1.35 3.3.09 5.19C109.9 76 118.16 87.1 126.67 98.44zM1.33 61.74c.72-3.61 1.2-7.29 2.2-10.83 6-21.43 30.6-30.34 47.5-17.06C60.93 41.64 63.39 52.62 62.9 65H7.1c-.84 22.21 15.15 35.62 35.53 28.78 7.15-2.4 11.36-8 13.47-15 1.07-3.51 2.84-4.06 6.14-3.06-1.69 8.76-5.52 16.08-13.52 20.66-12 6.86-29.13 4.64-38.14-4.89C5.26 85.89 3 78.92 2 71.39c-.15-1.2-.46-2.38-.7-3.57q.03-3.04.03-6.08zm5.87-1.49h50.43c-.33-16.06-10.33-27.47-24-27.57-15-.12-25.78 11.02-26.43 27.57z" fill="#FFF" />
        </svg>
      )
    },
    {
      name: 'MongoDB',
      category: 'Database',
      color: '#47A248',
      glowClass: 'hover:shadow-[0_0_40px_rgba(71,162,72,0.25)] hover:border-[#47A248]/30',
      iconGlow: 'bg-[#47A248]/10 text-[#47A248]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" fill="#439934" d="M88.038 42.812c1.605 4.643 2.761 9.383 3.141 14.296.472 6.095.256 12.147-1.029 18.142-.035.165-.109.32-.164.48-.403.001-.814-.049-1.208.012-3.329.523-6.655 1.065-9.981 1.604-3.438.557-6.881 1.092-10.313 1.687-1.216.21-2.721-.041-3.212 1.641-.014.046-.154.054-.235.08l.166-10.051-.169-24.252 1.602-.275c2.62-.429 5.24-.864 7.862-1.281 3.129-.497 6.261-.98 9.392-1.465 1.381-.215 2.764-.412 4.148-.618z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#45A538" d="M61.729 110.054c-1.69-1.453-3.439-2.842-5.059-4.37-8.717-8.222-15.093-17.899-18.233-29.566-.865-3.211-1.442-6.474-1.627-9.792-.13-2.322-.318-4.665-.154-6.975.437-6.144 1.325-12.229 3.127-18.147l.099-.138c.175.233.427.439.516.702 1.759 5.18 3.505 10.364 5.242 15.551 5.458 16.3 10.909 32.604 16.376 48.9.107.318.384.579.583.866l-.87 2.969z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#46A037" d="M88.038 42.812c-1.384.206-2.768.403-4.149.616-3.131.485-6.263.968-9.392 1.465-2.622.417-5.242.852-7.862 1.281l-1.602.275-.012-1.045c-.053-.859-.144-1.717-.154-2.576-.069-5.478-.112-10.956-.18-16.434-.042-3.429-.105-6.857-.175-10.285-.043-2.13-.089-4.261-.185-6.388-.052-1.143-.236-2.28-.311-3.423-.042-.657.016-1.319.029-1.979.817 1.583 1.616 3.178 2.456 4.749 1.327 2.484 3.441 4.314 5.344 6.311 7.523 7.892 12.864 17.068 16.193 27.433z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#409433" d="M65.036 80.753c.081-.026.222-.034.235-.08.491-1.682 1.996-1.431 3.212-1.641 3.432-.594 6.875-1.13 10.313-1.687 3.326-.539 6.652-1.081 9.981-1.604.394-.062.805-.011 1.208-.012-.622 2.22-1.112 4.488-1.901 6.647-.896 2.449-1.98 4.839-3.131 7.182a49.142 49.142 0 01-6.353 9.763c-1.919 2.308-4.058 4.441-6.202 6.548-1.185 1.165-2.582 2.114-3.882 3.161l-.337-.23-1.214-1.038-1.256-2.753a41.402 41.402 0 01-1.394-9.838l.023-.561.171-2.426c.057-.828.133-1.655.168-2.485.129-2.982.241-5.964.359-8.946z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#4FAA41" d="M65.036 80.753c-.118 2.982-.23 5.964-.357 8.947-.035.83-.111 1.657-.168 2.485l-.765.289c-1.699-5.002-3.399-9.951-5.062-14.913-2.75-8.209-5.467-16.431-8.213-24.642a4498.887 4498.887 0 00-6.7-19.867c-.105-.31-.407-.552-.617-.826l4.896-9.002c.168.292.39.565.496.879a6167.476 6167.476 0 016.768 20.118c2.916 8.73 5.814 17.467 8.728 26.198.116.349.308.671.491 1.062l.67-.78-.167 10.052z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#4AA73C" d="M43.155 32.227c.21.274.511.516.617.826a4498.887 4498.887 0 016.7 19.867c2.746 8.211 5.463 16.433 8.213 24.642 1.662 4.961 3.362 9.911 5.062 14.913l.765-.289-.171 2.426-.155.559c-.266 2.656-.49 5.318-.814 7.968-.163 1.328-.509 2.632-.772 3.947-.198-.287-.476-.548-.583-.866-5.467-16.297-10.918-32.6-16.376-48.9a3888.972 3888.972 0 00-5.242-15.551c-.089-.263-.34-.469-.516-.702l3.272-8.84z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#57AE47" d="M65.202 70.702l-.67.78c-.183-.391-.375-.714-.491-1.062-2.913-8.731-5.812-17.468-8.728-26.198a6167.476 6167.476 0 00-6.768-20.118c-.105-.314-.327-.588-.496-.879l6.055-7.965c.191.255.463.482.562.769 1.681 4.921 3.347 9.848 5.003 14.778 1.547 4.604 3.071 9.215 4.636 13.813.105.308.47.526.714.786l.012 1.045c.058 8.082.115 16.167.171 24.251z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#60B24F" d="M65.021 45.404c-.244-.26-.609-.478-.714-.786-1.565-4.598-3.089-9.209-4.636-13.813-1.656-4.93-3.322-9.856-5.003-14.778-.099-.287-.371-.514-.562-.769 1.969-1.928 3.877-3.925 5.925-5.764 1.821-1.634 3.285-3.386 3.352-5.968.003-.107.059-.214.145-.514l.519 1.306c-.013.661-.072 1.322-.029 1.979.075 1.143.259 2.28.311 3.423.096 2.127.142 4.258.185 6.388.069 3.428.132 6.856.175 10.285.067 5.478.111 10.956.18 16.434.008.861.098 1.718.152 2.577z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#A9AA88" d="M62.598 107.085c.263-1.315.609-2.62.772-3.947.325-2.649.548-5.312.814-7.968l.066-.01.066.011a41.402 41.402 0 001.394 9.838c-.176.232-.425.439-.518.701-.727 2.05-1.412 4.116-2.143 6.166-.1.28-.378.498-.574.744l-.747-2.566.87-2.969z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#B6B598" d="M62.476 112.621c.196-.246.475-.464.574-.744.731-2.05 1.417-4.115 2.143-6.166.093-.262.341-.469.518-.701l1.255 2.754c-.248.352-.59.669-.728 1.061l-2.404 7.059c-.099.283-.437.483-.663.722l-.695-3.985z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#C2C1A7" d="M63.171 116.605c.227-.238.564-.439.663-.722l2.404-7.059c.137-.391.48-.709.728-1.061l1.215 1.037c-.587.58-.913 1.25-.717 2.097l-.369 1.208c-.168.207-.411.387-.494.624-.839 2.403-1.64 4.819-2.485 7.222-.107.305-.404.544-.614.812-.109-1.387-.22-2.771-.331-4.158z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#CECDB7" d="M63.503 120.763c.209-.269.506-.508.614-.812.845-2.402 1.646-4.818 2.485-7.222.083-.236.325-.417.494-.624l-.509 5.545c-.136.157-.333.294-.398.477-.575 1.614-1.117 3.24-1.694 4.854-.119.333-.347.627-.525.938-.158-.207-.441-.407-.454-.623-.051-.841-.016-1.688-.013-2.533z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#DBDAC7" d="M63.969 123.919c.178-.312.406-.606.525-.938.578-1.613 1.119-3.239 1.694-4.854.065-.183.263-.319.398-.477l.012 3.64-1.218 3.124-1.411-.495z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#EBE9DC" d="M65.38 124.415l1.218-3.124.251 3.696-1.469-.572z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#CECDB7" d="M67.464 110.898c-.196-.847.129-1.518.717-2.097l.337.23-1.054 1.867z" />
          <path fillRule="evenodd" clipRule="evenodd" fill="#4FAA41" d="M64.316 95.172l-.066-.011-.066.01.155-.559-.023.56z" />
        </svg>
      )
    },
    {
      name: 'React Native',
      category: 'Mobile',
      color: '#61DAFB',
      glowClass: 'hover:shadow-[0_0_40px_rgba(97,218,251,0.25)] hover:border-[#61DAFB]/30',
      iconGlow: 'bg-[#61DAFB]/10 text-[#61DAFB]',
      svg: (
        <svg className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#61DAFB" d="M37.965 6.934c-2.12.072-4.14.588-5.965 1.64-3.648 2.106-5.826 5.97-6.805 10.543-.978 4.574-.875 10.013.1 16.1.376 2.347.926 4.815 1.562 7.338-2.503.71-4.916 1.47-7.136 2.318-5.76 2.2-10.52 4.83-13.992 7.965C2.256 55.972 0 59.788 0 64c0 4.212 2.256 8.03 5.729 11.164C9.2 78.3 13.96 80.93 19.72 83.13c2.22.848 4.633 1.606 7.136 2.317-.636 2.523-1.186 4.991-1.562 7.337-.975 6.09-1.076 11.527-.098 16.1.98 4.575 3.155 8.438 6.803 10.544s8.08 2.06 12.531.62c4.45-1.44 9.11-4.247 13.895-8.136 1.844-1.498 3.707-3.206 5.575-5.02 1.866 1.814 3.73 3.522 5.574 5.02 4.784 3.89 9.442 6.697 13.893 8.137 4.45 1.44 8.885 1.485 12.533-.62 3.648-2.107 5.826-5.97 6.805-10.544.978-4.574.873-10.012-.102-16.1-.376-2.347-.924-4.815-1.56-7.338 2.503-.71 4.916-1.47 7.136-2.317 5.76-2.199 10.52-4.83 13.992-7.965C125.744 72.03 128 68.212 128 64s-2.256-8.028-5.729-11.162c-3.472-3.134-8.232-5.766-13.992-7.965-2.22-.847-4.631-1.608-7.134-2.318.636-2.523 1.184-4.992 1.56-7.338.975-6.087 1.076-11.526.098-16.1-.978-4.575-3.154-8.437-6.803-10.543-3.648-2.105-8.08-2.06-12.531-.62-4.45 1.44-9.11 4.248-13.895 8.136-1.844 1.5-3.71 3.208-5.577 5.022-1.867-1.813-3.73-3.523-5.574-5.022-4.783-3.888-9.439-6.698-13.889-8.138-2.226-.72-4.448-1.09-6.57-1.02zm.256 5.545c1.33-.038 2.854.207 4.6.77 3.49 1.13 7.675 3.57 12.093 7.16 1.702 1.382 3.443 2.982 5.197 4.69-3.664 3.96-7.298 8.463-10.814 13.434-6.063.56-11.78 1.456-17.043 2.65-.6-2.374-1.116-4.68-1.463-6.847-.9-5.62-.92-10.465-.152-14.053.767-3.587 2.202-5.767 4.144-6.888.971-.56 2.108-.88 3.438-.916zm51.559 0c1.33.037 2.467.355 3.438.916 1.942 1.12 3.377 3.3 4.144 6.887.768 3.587.75 8.433-.15 14.054-.347 2.165-.862 4.474-1.463 6.846-5.262-1.193-10.98-2.09-17.045-2.649-3.516-4.97-7.152-9.474-10.816-13.435 1.754-1.707 3.497-3.308 5.199-4.69 4.418-3.592 8.603-6.028 12.094-7.158 1.745-.564 3.27-.808 4.6-.77zM64 29.102a123.445 123.445 0 0 1 7.44 8.926c-2.444-.11-4.917-.184-7.44-.184-2.522 0-4.995.073-7.44.184A123.44 123.44 0 0 1 64 29.102zm0 14.308c3.985 0 7.87.157 11.634.44a154.962 154.962 0 0 1 6.199 9.853A154.967 154.967 0 0 1 87.267 64a155.063 155.063 0 0 1-5.434 10.295 155.064 155.064 0 0 1-6.2 9.856c-3.763.283-7.648.441-11.632.441a155.301 155.301 0 0 1-11.638-.44 155.034 155.034 0 0 1-6.197-9.857 154.937 154.937 0 0 1-5.434-10.293 155.031 155.031 0 0 1 5.436-10.297 155.107 155.107 0 0 1 6.2-9.855 155.16 155.16 0 0 1 11.633-.44zm-18.773 1.163a164.291 164.291 0 0 0-3.88 6.35 164.27 164.27 0 0 0-3.56 6.534 123.471 123.471 0 0 1-4.012-10.906c3.59-.8 7.412-1.47 11.452-1.978zm37.547 0a123.501 123.501 0 0 1 11.452 1.978 123.463 123.463 0 0 1-4.012 10.908 164.214 164.214 0 0 0-3.56-6.537 164.291 164.291 0 0 0-3.88-6.35zm-54.409 3.341c1.598 5.154 3.681 10.554 6.23 16.084-2.55 5.532-4.63 10.934-6.23 16.088-2.355-.665-4.61-1.374-6.66-2.156-5.319-2.03-9.524-4.438-12.248-6.898-2.723-2.458-3.893-4.79-3.893-7.033 0-2.242 1.17-4.572 3.893-7.03 2.724-2.46 6.93-4.867 12.248-6.897 2.05-.783 4.305-1.493 6.66-2.159zm71.27 0c2.356.666 4.612 1.376 6.66 2.16 5.32 2.03 9.525 4.436 12.249 6.895 2.723 2.46 3.893 4.79 3.893 7.031 0 2.243-1.17 4.575-3.893 7.033-2.724 2.46-6.93 4.866-12.248 6.897-2.05.782-4.307 1.49-6.662 2.156-1.598-5.153-3.68-10.553-6.227-16.084 2.549-5.532 4.63-10.933 6.229-16.088zM64 52.592A11.41 11.41 0 0 0 52.592 64a11.41 11.41 0 0 0 11.409 11.408A11.41 11.41 0 0 0 75.409 64 11.41 11.41 0 0 0 64 52.592Zm26.214 17.951a123.521 123.521 0 0 1 4.01 10.908c-3.588.8-7.41 1.471-11.448 1.98a164.295 164.295 0 0 0 3.877-6.353 164.27 164.27 0 0 0 3.56-6.535zm-52.427.002a164.17 164.17 0 0 0 3.56 6.533 165.81 165.81 0 0 0 3.88 6.352 123.431 123.431 0 0 1-11.452-1.979 123.474 123.474 0 0 1 4.012-10.906zM32.252 86.82c5.262 1.192 10.98 2.087 17.045 2.646 3.516 4.973 7.152 9.477 10.816 13.44-1.754 1.705-3.495 3.305-5.197 4.69-4.418 3.59-8.607 6.03-12.098 7.16-3.49 1.128-6.095.973-8.037-.148-1.942-1.122-3.375-3.3-4.142-6.887-.768-3.588-.749-8.433.152-14.056.347-2.165.86-4.473 1.461-6.845zm63.495 0c.6 2.372 1.116 4.68 1.463 6.845.9 5.623.92 10.468.152 14.056-.767 3.588-2.202 5.767-4.144 6.89-1.942 1.12-4.546 1.273-8.037.143-3.491-1.13-7.676-3.57-12.094-7.16-1.701-1.383-3.444-2.983-5.197-4.69 3.664-3.96 7.298-8.466 10.814-13.438 6.063-.559 11.78-1.454 17.043-2.646zM56.56 89.972a164.301 164.301 0 0 0 7.441.186 164.301 164.301 0 0 0 7.442-.186 123.436 123.436 0 0 1-7.442 8.93 123.432 123.432 0 0 1-7.44-8.93z" />
        </svg>
      )
    }
  ];

  // Motion variants for staggering child elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section
      id="arsenal"
      className="relative overflow-hidden border-y border-slate-200/70 bg-slate-50 py-24 text-slate-900 dark:border-white/5 dark:bg-[#0B1120] dark:text-slate-100 md:py-32"
    >
      {/* Background Decorative Elements */}
      {/* Repeating Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ mixBlendMode: 'overlay' }}>
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.07)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      {/* Floating Ambient Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 blur-[130px] rounded-full animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-500/10 to-blue-500/10 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" style={{ animationDuration: '8s' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Heading with Glowing Effect */}
        <div className="text-center mb-16 relative">
          {/* Cyan Glow behind Section Heading */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-24 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl rounded-full opacity-60 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
              Core Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-light via-primary-light to-secondary">Arsenal</span>
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 md:text-base">
              Technologies I use to build modern, scalable, and high-performance web & mobile applications.
            </p>
            <div className="h-1 w-20 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full mt-6" />
          </motion.div>
        </div>

        {/* Technologies Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={cardVariants}
              whileHover={{
                scale: 1.03,
                y: -5,
                transition: { duration: 0.2, ease: "easeOut" }
              }}
              className={`group relative flex h-48 cursor-pointer flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white/80 p-6 backdrop-blur-[12px] transition-all duration-300 dark:border-white/10 dark:bg-slate-900/40 ${tech.glowClass}`}
            >
              {/* Inner Gradient Hover Overlay */}
              <div
                className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 120%, ${tech.color}15 0%, transparent 70%)`
                }}
              />

              {/* Card Header: Logo & Category */}
              <div className="flex justify-between items-start w-full">
                <div className={`p-3 rounded-2xl ${tech.iconGlow} transition-colors duration-300`}>
                  {tech.svg}
                </div>
                <span className="rounded-full border border-slate-200/80 bg-slate-100 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-600 dark:border-white/5 dark:bg-slate-950/40 dark:text-slate-500">
                  {tech.category}
                </span>
              </div>

              {/* Card Footer: Tech Name & Description indicator */}
              <div className="mt-auto">
                <h3 className="text-lg font-bold tracking-wide text-slate-900 transition-all duration-300 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary dark:text-white dark:group-hover:from-white dark:group-hover:to-slate-300">
                  {tech.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[11px] tracking-tight text-slate-600 dark:text-slate-500">Active Usage</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechArsenal;
