import { useEffect, useRef } from "react";
import { motion } from "motion/react";

function CareerCard({imageSrc, companyName, role, team, date, languages, description}){
  return (
    <div className="flex justify-left p-2">
      <article className="max-w-5xl w-full">
          <div className="space-y-1 pb-1">
            <div className="flex items-center justify-start gap-2">
              <img src={imageSrc} width={25} className="rounded-lg" />
              <h3 className="text-lg md:text-xl font-semibold tracking-tighter">{companyName}</h3>
            </div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs md:text-sm tracking-tighter">{role}{team && `, ${team}`}</h3>
              <h5 className="text-xs md:text-sm tracking-tighter">{date}</h5>
            </div>
          </div>
          <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
            {languages.map((language, index) => (
              <img key={index} className="h-5" src={language} />
            ))}
          </div>
        <div className="block h-full rounded-lg md:pl-5">
            <div className="p-1 flex flex-col text-xs md:text-sm font-normal dark:text-gray-100 gap-y-1">
              {description}
            </div>
        </div>
      </article>
    </div>
  )
}
function ProjectCard({imageSrc, projectName, date, languages, githubLink, liveLink, steamLink, description, previewImg, previewVideo}){
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if(video){
      video.muted = true;
      try{ video.play(); } catch (error) { console.warn('Autoplay failed:', error); }
    }
  }, []);
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ default: { type: "spring" },
      opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl">
    <article className="w-4xl">
      <div className="flex items-start justify-center gap-2">
        <img src={imageSrc} width={32} />
        <h3 className="text-xl font-semibold tracking-tighter">{projectName}</h3>
      </div>
      <div>
        <div className="flex flex-wrap items-start justify-center gap-1 pt-2 pb-3">
          {languages.map((language, index) => (
            <img key={index} className="h-5" src={language} />
          ))}
        </div>
        <h4 className="text-sm tracking-tighter text-center font-semibold text-gray-500 dark:text-gray-400 mb-2">{date}</h4>
        <div className="flex gap-0.5 justify-center">
          {githubLink && <a target="_blank" className="cardLink flex gap-0.5" href={githubLink}>
            <svg width="20" height="20" viewBox="0 0 30 30" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
            </svg>
            <h5 className="text-sm tracking-tighter">GitHub</h5>
          </a>}
          {steamLink && (
            <>
            <span className="text-sm tracking-tighter">|</span>
            <a target="_blank" className="cardLink flex gap-0.5" href={steamLink}>
              <svg width="20" height="20" viewBox="-20 -20 300 300" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
                <path xmlns="http://www.w3.org/2000/svg" d="M127.778579,0 C60.4203546,0 5.24030561,52.412282 0,119.013983 L68.7236558,147.68805 C74.5451924,143.665561 81.5845466,141.322185 89.1497766,141.322185 C89.8324924,141.322185 90.5059824,141.340637 91.1702465,141.377541 L121.735621,96.668877 L121.735621,96.0415165 C121.735621,69.1388208 143.425688,47.2457835 170.088511,47.2457835 C196.751333,47.2457835 218.441401,69.1388208 218.441401,96.0415165 C218.441401,122.944212 196.751333,144.846475 170.088511,144.846475 C169.719475,144.846475 169.359666,144.83725 168.99063,144.828024 L125.398299,176.205276 C125.425977,176.786507 125.444428,177.367738 125.444428,177.939743 C125.444428,198.144443 109.160732,214.575753 89.1497766,214.575753 C71.5836817,214.575753 56.8868387,201.917832 53.5655182,185.163615 L4.40997549,164.654462 C19.6326942,218.967277 69.0834655,258.786219 127.778579,258.786219 C198.596511,258.786219 256,200.847629 256,129.393109 C256,57.9293643 198.596511,0 127.778579,0 Z M80.3519677,196.332478 L64.6033732,189.763644 C67.389592,195.63131 72.2239585,200.539484 78.6359521,203.233444 C92.4932392,209.064206 108.472481,202.430791 114.247888,188.435116 C117.043333,181.663313 117.061785,174.190342 114.294018,167.400086 C111.526251,160.609831 106.295171,155.31417 99.5879487,152.491048 C92.9176301,149.695603 85.7767911,149.797088 79.5031858,152.186594 L95.777656,158.976849 C105.999942,163.276114 110.834309,175.122157 106.571948,185.436702 C102.318812,195.751247 90.574254,200.631743 80.3519677,196.332478 Z M202.30901,96.0424391 C202.30901,78.1165345 187.85204,63.5211763 170.092201,63.5211763 C152.323137,63.5211763 137.866167,78.1165345 137.866167,96.0424391 C137.866167,113.968344 152.323137,128.554476 170.092201,128.554476 C187.85204,128.554476 202.30901,113.968344 202.30901,96.0424391 Z M145.938821,95.9870838 C145.938821,82.4988323 156.779242,71.5661525 170.138331,71.5661525 C183.506646,71.5661525 194.347066,82.4988323 194.347066,95.9870838 C194.347066,109.475335 183.506646,120.408015 170.138331,120.408015 C156.779242,120.408015 145.938821,109.475335 145.938821,95.9870838 Z"></path>
              </svg>
              <h5 className="text-sm tracking-tighter">Steam</h5>
            </a>
            </>
          )}
          {liveLink &&
          <>
            <span className="text-sm tracking-tighter">|</span>
            <a target="_blank" className="cardLink flex gap-0.5" href={liveLink}>
              <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
              </svg>
              <h5 className="text-sm tracking-tighter">Link</h5>
            </a>
          </>}
        </div>
      </div>
      <div className="block h-full rounded-lg">
        <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
          <p>{description}</p>
        </div>
        {previewImg && (
          <img src={previewImg} alt={`${projectName} preview`} className="w-full h-auto rounded-lg" />
        )}
        {previewVideo && (
          <video ref={videoRef} controls className="w-full h-auto rounded-lg" loop playsInline muted autoPlay>
            <source src={previewVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    </article>
    </motion.div>
  );
}
export function PhysicsProjectCard(){
  return (
    <ProjectCard
      imageSrc="./physicssandbox.png"
      projectName="Physics Sandbox"
      date="June 2024 - July 2024"
      languages={[
        "https://img.shields.io/badge/javascript-yellow?logo=javascript&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/webgl-red?logo=webgl&style=for-the-badge&logoColor=white&logoSize=auto",
      ]}
      githubLink="https://github.com/josephHelfenbein/physics-sandbox"
      liveLink="https://josephhelfenbein.github.io/physics-sandbox/"
      description="A rigid body physics engine with simulated cubes and spheres. It has real-time raytraced shadows and a Blinn-Phong shader using WebGL."
      previewVideo="./physicssandbox-clip.mp4"
    />
  );
}
export function MaterialProjectCard(){
  return (
    <ProjectCard
      imageSrc="./materialviewer-logo.svg"
      projectName="Material Viewer"
      date="September 2024 - November 2024"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/opengl-5586A4?logo=opengl&style=for-the-badge&logoColor=white&logoSize=auto"
      ]}
      githubLink="https://github.com/josephHelfenbein/material-viewer"
      description="A 3D desktop application for previewing PBR materials using OpenGL and C++. It features HDRI environments, image-based lighting, and PBR shading. Users can upload individual image textures, custom .mat files, or .zip files for material previewing, and save viewed materials in a custom .mat format for easy sharing."
      previewVideo="./materialviewer-clip.mp4"
    />
  );
}
export function GustGridProjectCard(){
  return (
    <ProjectCard
      imageSrc="./gustgrid-logo.svg"
      projectName="GustGrid"
      date="June 2025"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/opengl-5586A4?logo=opengl&style=for-the-badge&logoColor=white&logoSize=auto",
        "https://img.shields.io/badge/cuda-76B900?logo=nvidia&style=for-the-badge&logoColor=white"
      ]}
      githubLink="https://github.com/josephHelfenbein/gustgrid"
      description="A real-time visualization tool of PC airflow and thermal dynamics built in C++, OpenGL, and CUDA. It accurately models heat dissipation, fan performance, and airflow patterns within complex computer chassis geometries, and has a graphical interface to adjust component layouts, enabling rapid design iterations."
      previewVideo="./gustgrid-clip.mp4"
    />
  );
}
export function GustGridVulkanProjectCard(){
  return (
    <ProjectCard
      imageSrc="./gustgrid-vulkan.svg"
      projectName="GustGrid-Vulkan"
      date="June 2025 - August 2025"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/vulkan-A41E22?logo=vulkan&style=for-the-badge&logoColor=white&logoSize=auto",
      ]}
      githubLink="https://github.com/josephHelfenbein/gustgrid-vulkan"
      description="A real-time visualization tool of PC airflow and thermal dynamics re-engineered with C++ and Vulkan. This Vulkan port replaces the original OpenGL renderer and translates all CUDA kernels into Vulkan compute shaders, running cross-platform on macOS (via MoltenVK), Linux, and Windows."
      previewVideo="./gustgrid-vulkan-clip.mp4"
    />
  );
}
export function NeuroPBRProjectCard(){
  return (
    <ProjectCard
      imageSrc="./neuropbr.png"
      projectName="NeuroPBR"
      date="October 2025 - December 2025"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/cuda-76B900?logo=nvidia&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/python-3776AB?logo=python&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/pytorch-EE4C2C?logo=pytorch&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/objective%20c++-6866fb?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/metal-0DBF8D.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iNzIwcHgiIGhlaWdodD0iNzIwcHgiIHZpZXdCb3g9IjEyMCAxMjAgNTUwIDU1MCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgICAgICAgICAgPHBvbHlnb24gZmlsbD0iI2ZmZmZmZiIgcG9pbnRzPSIxNDEgMTMyIDMzNCAzNjggMzM0IDE5NSA2NTEgNTQ1IDU2OSA1NDUgMzk4IDM2NCAzOTYgNTQ1IDIwNSAzMDkgMjA1IDU0NSAxNDEgNTQ1Ii8+Cjwvc3ZnPg==&logoColor=white&style=for-the-badge",
        "https://img.shields.io/badge/swift-FA7343?logo=swift&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/flutter-02569B?logo=flutter&style=for-the-badge&logoColor=white"
      ]}
      githubLink="https://github.com/josephHelfenbein/NeuroPBR"
      description="Converts three iPhone photos into PBR materials, powered by a fully GPU-accelerated pipeline. It uses a custom CUDA renderer for synthetic training data, a multi-view ResNet50/ViT-UNet teacher model for detailed material reconstruction, and a distilled FP16 MobileNetV3/ViT-UNet student optimized for the Apple Neural Engine. The iOS app delivers real-time on-device inference with a Metal real-time 3D previewer."
      previewImg="./neuropbr-img.jpg"
    />
  );
}
export function RindProjectCard(){
  return (
    <ProjectCard
      imageSrc="./rind.png"
      projectName="Rind"
      date="November 2025 - June 2026"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/vulkan-A41E22?logo=vulkan&style=for-the-badge&logoColor=white&logoSize=auto",
        "https://img.shields.io/badge/ispc-0071C5?logo=intel&style=for-the-badge&logoColor=white&logoSize=auto"
      ]}
      githubLink="https://github.com/josephHelfenbein/rind"
      steamLink="https://store.steampowered.com/app/4412940/Rind/"
      description="A robot shooter game and the custom C++/Vulkan engine it runs on. The engine is a deferred PBR renderer with a multi-queue asynchronous render graph, featuring spherical-harmonic global illumination, PCSS soft shadows, screen-space reflections, and ray-marched volumetrics, with CPU hot paths accelerated by multi-target ISPC SIMD kernels, a spatial hash grid for colliders, and a thread pool. It runs cross-platform on Windows, macOS (via MoltenVK), and Linux, and additionally ships as a reusable engine library."
      previewVideo="./rind-clip.mp4"
    />
  );
}
export function PairGridProjectCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
      <img src="./pairgrid-icon.svg" width={32} />
      <h3 className="text-xl font-semibold tracking-tighter">PairGrid</h3>
    </div>
      
      <div>
      <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
          <img className="h-5" src="https://img.shields.io/badge/Nuxt.js-00DC82?style=for-the-badge&logo=nuxt&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/go-00ADD8?style=for-the-badge&logo=go&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/clerk-6C47FF?logo=clerk&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/hasura-1EB4D4?logo=hasura&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/graphql-E10098?style=for-the-badge&logo=graphql&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/pusher-300D4F?style=for-the-badge&logo=pusher&logoColor=white" />

          
          </div>
          <h5 className="text-sm tracking-tighter text-center font-semibold">December 2024 - February 2025</h5>
          <div className="flex gap-0.5 justify-center">
          <a target="_blank" className="cardLink flex gap-0.5" href="https://github.com/josephHelfenbein/pairgrid">
          <svg width="20" height="20" viewBox="0 0 30 30" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">
          GitHub</h5>
          </a> |
          <a target="_blank" className="cardLink flex gap-0.5" href="https://www.pairgrid.com/">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">Link</h5>
          </a>
          </div>
        </div>

      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>PairGrid connects developers by similarity to pair program and build together. It matches them using interests, tech stack, and coding goals, and includes real-time chat, voice calls, and screen sharing.</p>
          </div>
      </div>
    </article>
    </motion.div>
  )
}
export function RecapGridProjectCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
      <img src="./recapgrid-icon.png" width={32} />
      <h3 className="text-xl font-semibold tracking-tighter">RecapGrid</h3>
    </div>
      
      <div>
      <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
          <img className="h-5" src="https://img.shields.io/badge/Nuxt.js-00DC82?style=for-the-badge&logo=nuxt&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/java-5382A1.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iMzUwcHgiIGhlaWdodD0iMzUwcHgiIHZpZXdCb3g9IjAgMCAyNTYgMzQ2IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik04Mi41NTM5NDkxLDI2Ny40NzI1MjQgQzgyLjU1Mzk0OTEsMjY3LjQ3MjUyNCA2OS4zNTU1MiwyNzUuMTQ3ODY5IDkxLjk0NjgyMTgsMjc3Ljc0NTEwNSBDMTE5LjMxNTU0OSwyODAuODY3Mzc1IDEzMy4zMDMzODksMjgwLjQxOTYwNyAxNjMuNDYzOTEzLDI3NC43MTEyNzMgQzE2My40NjM5MTMsMjc0LjcxMTI3MyAxNzEuMzkzMzk2LDI3OS42ODMyNTggMTgyLjQ2NzQ5MSwyODMuOTg5NjQ0IEMxMTQuODU1NTY0LDMxMi45NjY5ODIgMjkuNDQ4Mzc4MiwyODIuMzExMjE1IDgyLjU1Mzk0OTEsMjY3LjQ3MjUyNCIvPjxwYXRoIGQ9Ik03NC4yOTIxMzA5LDIyOS42NTg5OTYgQzc0LjI5MjEzMDksMjI5LjY1ODk5NiA1OS40ODg4MTQ1LDI0MC42MTY3MjcgODIuMDk2ODcyNywyNDIuOTU1MTcxIEMxMTEuMzMzMDA0LDI0NS45NzEzMTYgMTM0LjQyMTQxMSwyNDYuMjE4MDA3IDE3NC4zNzMyMzYsMjM4LjUyNDk3NSBDMTc0LjM3MzIzNiwyMzguNTI0OTc1IDE3OS44OTkxMTMsMjQ0LjEyNzE4NSAxODguNTg4MjE4LDI0Ny4xOTA4MDcgQzEwNi44NDEzNjcsMjcxLjA5NDY5MSAxNS43OTAwOCwyNDkuMDc1ODk4IDc0LjI5MjEzMDksMjI5LjY1ODk5NiIvPjxwYXRoIGQ9Ik0xNDMuOTQxODE4LDE2NS41MTQ3MDUgQzE2MC42MDEzNjcsMTg0LjY5NTE1NiAxMzkuNTY0Njg0LDIwMS45NTUxNDIgMTM5LjU2NDY4NCwyMDEuOTU1MTQyIEMxMzkuNTY0Njg0LDIwMS45NTUxNDIgMTgxLjg2NjEyNCwxODAuMTE3ODc2IDE2Mi40Mzg5ODIsMTUyLjc3MjQyMiBDMTQ0LjI5NDYzMywxMjcuMjcxMDk4IDEzMC4zODAzMzUsMTE0LjYwMDQ5NSAyMDUuNzA2NzA1LDcwLjkxMzg2MTggQzIwNS43MDY3MDUsNzAuOTEzODYxOCA4Ny40NjkxNDkxLDEwMC40NDQxNiAxNDMuOTQxODE4LDE2NS41MTQ3MDUiLz48cGF0aCBkPSJNMjMzLjM2NDAxNSwyOTUuNDQxNjg3IEMyMzMuMzY0MDE1LDI5NS40NDE2ODcgMjQzLjEzMTExMywzMDMuNDg5Mzk2IDIyMi42MDczNiwzMDkuNzE1MzE2IEMxODMuNTgwODU4LDMyMS41Mzc4NjIgNjAuMTc0ODk0NSwzMjUuMTA3ODk4IDI1Ljg5MzIzNjQsMzEwLjE4NjM1NiBDMTMuNTY5ODYxOCwzMDQuODI1MjUxIDM2LjY3OTY4LDI5Ny4zODU0MjUgNDMuOTQ5MTQ5MSwyOTUuODI0MjkxIEM1MS41MzA0NzI3LDI5NC4xODAzMDUgNTUuODYyOTIzNiwyOTQuNDg2NTc1IDU1Ljg2MjkyMzYsMjk0LjQ4NjU3NSBDNDIuMTU4MDgsMjg0LjgzMjExNiAtMzIuNzE5NTkyNywzMTMuNDQzNjA3IDE3LjgyODc3MDksMzIxLjYzNzQ2OSBDMTU1LjY4MTUxMywzNDMuOTkzMjUxIDI2OS4xMjExNjQsMzExLjU3MDYxOCAyMzMuMzY0MDE1LDI5NS40NDE2ODciLz48cGF0aCBkPSJNODguOTAwODg3MywxOTAuNDc5ODI1IEM4OC45MDA4ODczLDE5MC40Nzk4MjUgMjYuMTI4NzU2NCwyMDUuMzg5MjY1IDY2LjY3MTcwOTEsMjEwLjgwMzQzMyBDODMuNzkwMTk2NCwyMTMuMDk1MzMxIDExNy45MTU0NjIsMjEyLjU3NjgxNSAxNDkuNzAyMjg0LDIwOS45MTM0ODQgQzE3NS42ODAyMzMsMjA3LjcyMjEyNCAyMDEuNzY1MjM2LDIwMy4wNjI5MjQgMjAxLjc2NTIzNiwyMDMuMDYyOTI0IEMyMDEuNzY1MjM2LDIwMy4wNjI5MjQgMTkyLjYwNTA5MSwyMDYuOTg1Nzc1IDE4NS45Nzc5NDksMjExLjUxMDkyNCBDMTIyLjIzMzk0OSwyMjguMjc1NjY1IC0wLjkwNzYzNjM2NCwyMjAuNDc2NTA5IDM0LjU0MzI0MzYsMjAzLjMyODIzMyBDNjQuNTI0MTAxOCwxODguODM1ODQgODguOTAwODg3MywxOTAuNDc5ODI1IDg4LjkwMDg4NzMsMTkwLjQ3OTgyNSIvPjxwYXRoIGQ9Ik0yMDEuNTA2NDQ0LDI1My40MjIzMTMgQzI2Ni4zMDUxNjQsMjE5Ljc1MDQgMjM2LjM0NDc4NSwxODcuMzkyIDIxNS40MzI4NDQsMTkxLjc1MTQ0NyBDMjEwLjMwNzI1OCwxOTIuODE4MjY5IDIwOC4wMjE4NzYsMTkzLjc0MjY2MiAyMDguMDIxODc2LDE5My43NDI2NjIgQzIwOC4wMjE4NzYsMTkzLjc0MjY2MiAyMDkuOTI0NjU1LDE5MC43NjE4OTEgMjEzLjU1ODkyNCwxODkuNDcxNjUxIEMyNTQuOTI5NDU1LDE3NC45MjcxMjcgMjg2Ljc0NjA2NSwyMzIuMzY4ODczIDIwMC4yMDQxMDIsMjU1LjExOTM2IEMyMDAuMjA0MTAyLDI1NS4xMjAyOTEgMjAxLjIwNjY5MSwyNTQuMjIzODI1IDIwMS41MDY0NDQsMjUzLjQyMjMxMyIvPjxwYXRoIGQ9Ik0xNjIuNDM4OTgyLDAuMzcxNDMyNzI3IEMxNjIuNDM4OTgyLDAuMzcxNDMyNzI3IDE5OC4zMjU1MjcsMzYuMjcwMDggMTI4LjQwMjE1Myw5MS40NzIwNTgyIEM3Mi4zMzA3MDU1LDEzNS43NTM1NDIgMTE1LjYxNjExNiwxNjEuMDAxNjU4IDEyOC4zNzg4OCwxODkuODQ4NjY5IEM5NS42NDkwNDczLDE2MC4zMTgzNzEgNzEuNjI5NzMwOSwxMzQuMzIyNzM1IDg3Ljc0Mzc2NzMsMTEwLjEyODQwNyBDMTExLjM5NTM3NSw3NC42MTMyOTQ1IDE3Ni45MTgzNDIsNTcuMzk0MjY5MSAxNjIuNDM4OTgyLDAuMzcxNDMyNzI3Ii8+PHBhdGggZD0iTTk1LjI2ODMwNTUsMzQ0LjY2NTM2NyBDMTU3LjQ2Njk5NiwzNDguNjQ2ODY1IDI1Mi45ODAxMzEsMzQyLjQ1NjMyIDI1NS4yNDIyNCwzMTMuMDI1NjI5IEMyNTUuMjQyMjQsMzEzLjAyNTYyOSAyNTAuODkzOTY0LDMyNC4xODI1NzUgMjAzLjgzODM3MSwzMzMuMDQyOTY3IEMxNTAuNzUwNDg3LDM0My4wMzM0ODQgODUuMjc0MDY1NSwzNDEuODY3MDU1IDQ2LjQzOTMzMDksMzM1LjQ2NDI2MiBDNDYuNDQwMjYxOCwzMzUuNDYzMzMxIDU0LjM4OTI5NDUsMzQyLjA0MzkyNyA5NS4yNjgzMDU1LDM0NC42NjUzNjciLz48L3N2Zz4=&style=for-the-badge&logoColor=white&logoSize=auto" />
          <img className="h-5" src="https://img.shields.io/badge/clerk-6C47FF?logo=clerk&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/spring%20boot-6DB33F?logo=spring&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/google%20cloud%20run-4285F4?style=for-the-badge&logo=google%20cloud&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/google%20cloud%20tasks-4285F4?style=for-the-badge&logo=google%20cloud&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/google%20cloud%20storage-4285F4?logo=google%20cloud%20storage&style=for-the-badge&logoColor=white" />

          
          </div>
          <h5 className="text-sm tracking-tighter text-center font-semibold">February 2025 - May 2025</h5>
          <div className="flex gap-0.5 justify-center">
          <a target="_blank" className="cardLink flex gap-0.5" href="https://github.com/josephHelfenbein/recapgrid">
          <svg width="20" height="20" viewBox="0 0 30 30" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">
          GitHub</h5>
          </a> |
          <a target="_blank" className="cardLink flex gap-0.5" href="https://www.recapgrid.com/">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">Link</h5>
          </a>
          </div>
        </div>

      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>RecapGrid is an AI-powered video summarization tool that transforms any MP4 into short-form content. It automatically detects key moments, extracts timestamped clips, generates synchronized AI narration with background music, and stitches everything together, delivering concise, engaging summaries with a single press. </p>
          </div>
      </div>
    </article>
    </motion.div>
  )
}
export function TravelAmuletProjectCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
    <img src="./travelamulet-icon.png" width={32} />
    <h3 className="text-xl font-semibold tracking-tighter">TravelAmulet</h3>
    </div>
      <div className="flex items-start justify-between gap-5">
          <div>
          <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
            <img className="h-5" src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" />
            <img className="h-5" src="https://img.shields.io/badge/Three.js-black?logo=three.js&style=for-the-badge&logoColor=white" />
            <img className="h-5" src="https://img.shields.io/badge/Flask-4590A1?logo=flask&style=for-the-badge&logoColor=white" />
            <img className="h-5" src="https://img.shields.io/badge/openai%20api-black?logo=openai&style=for-the-badge&logoColor=white" />
            <img className="h-5" src="https://img.shields.io/badge/google%20maps%20api-4285F4?logo=google%20maps&style=for-the-badge&logoColor=white" />
            <img className="h-5" src="https://img.shields.io/badge/amadeus%20api-1b69bc.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iNjkuMjY3NjI0IiBoZWlnaHQ9Ijg0LjgxODM3NSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgNjkuMjY3NjI0IDg0LjgxODM3NSI+PHBhdGggZD0iTSA1MS4xMjgzNzUsNjUuODUyMTI1IEMgNDcuMjQwNzUsNjcuMzg0MjUgMzcuODE1LDcwLjQ0Njc1IDMwLjg2NjI1LDcwLjQ0Njc1IGMgLTcuNTQwMTI1LDAgLTEzLjE5Mzg3NSwtMi41OTEyNSAtMTMuMTkzODc1LC0xMC44MzgzNzUgMCwtNy4xODUgMy44ODUyNSwtMTEuMzA3NjI1IDE0LjI1NTM3NSwtMTEuNjYxNjI1IGwgMTkuMjAwNjI1LC0wLjcwNjUgeiBNIDQwLjI5LDAgQyAyNC4wMzMyNSwwIDExLjMxMDU1LDQuMDA2Mzc1IDYuMzYyMyw2LjQ4MSBsIDMuODg4MTg4LDEzLjY2NDUgYyAwLDAgMTIuNDg4NzYyLC00LjQ3NiAyNC43Mzc3NjIsLTQuNDc2IDEwLjQ4NDg3NSwwIDE1LjkwMjg3NSwyLjk0Mzc1IDE1LjkwMjg3NSwxMy4zMSB2IDUuODkxNjI1IEggMzQuOTg4MjUgQyA4LjAxMjIxMjUsMzQuODcxMTI1IDAsNDcuMjQwMjUgMCw2MC45MDU3NSBjIDAsMTguMTM5Njc1IDE0LjEzNzc1LDIzLjkxMjYyNSAyNi45NzgsMjMuOTEyNjI1IDE0Ljk2MDUsMCAyMy42NzkyNSwtNi4yNDI2NzUgMjQuNzM4MjUsLTYuMjQyNjc1IDAuODI1NzUsMCAzLjg4ODI1LDMuMjk2ODc1IDE3LjU1MTM3NSwzLjI5Njg3NSB2IC01Ny43MjIyIEMgNjkuMjY3NjI1LDYuODM1IDU4LjU0OTM3NSwwIDQwLjI5LDAgWiIgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MC4xMjUiIC8+PC9zdmc+Cg==&style=for-the-badge&logoColor=white" />
            <img className="h-5" src="https://img.shields.io/badge/tidb%20serverless-000000.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDQwIDUwIj4KPHBhdGggZD0iTTIxLjI4NzcgMC4zMDA3ODFMMC4yOTM5NDUgMTIuNjY5NFYzNy40MDI1TDIxLjI4NzcgNDkuNzcxMUw0Mi4yNzczIDM3LjQwMjVWMTIuNjY5NEwyMS4yODc3IDAuMzAwNzgxWiIgZmlsbD0iI0RDMTUwQiIgLz4KPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE0LjI4NzYgMzcuNDAyOFYyMC45MTU1TDcuMjkxMDIgMjUuMDM4NFYxNi43OTI2TDIxLjI4ODIgOC41NDY4OEwyOC4yODQ4IDEyLjY2OThMMjEuMjg4MiAxNi43OTI2VjQxLjUyNTdMMTQuMjg3NiAzNy40MDI4WiIgLz4KPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI4LjI4NDIgMzcuNDAzMVYyMC45MTU5TDM1LjI4MDcgMTYuNzkzVjMzLjI4MDNMMjguMjg0MiAzNy40MDMxWiIgLz4KPC9zdmc+&style=for-the-badge" />
            </div>
            <h5 className="text-sm tracking-tighter text-center font-semibold">July 2024 - August 2024</h5>
            <div className="flex gap-0.5 justify-center">
            <a target="_blank" className="cardLink flex gap-0.5" href="https://github.com/josephHelfenbein/travel-amulet">
            <svg width="20" height="20" viewBox="0 0 30 30" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
            </svg>
            <h5 className="text-sm tracking-tighter">
            GitHub</h5>
            </a> |
            <a target="_blank" className="cardLink flex gap-0.5" href="https://travelamulet.vercel.app/">
            <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
            </svg>
            <h5 className="text-sm tracking-tighter">Link</h5>
            </a> |
            <a target="_blank" className="cardLink flex gap-0.5" href="https://devpost.com/software/travelamulet/">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.002 1.61 0 12.004 6.002 22.39h11.996L24 12.004 17.998 1.61zm1.593 4.084h3.947c3.605 0 6.276 1.695 6.276 6.31 0 4.436-3.21 6.302-6.456 6.302H7.595zm2.517 2.449v7.714h1.241c2.646 0 3.862-1.55 3.862-3.861.009-2.569-1.096-3.853-3.767-3.853z"></path>
            </svg>
            <h5 className="text-sm tracking-tighter">Devpost</h5>
            </a>
            </div>
          </div>
        </div>
      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>Lets users take a quiz for travel preferences, and then uses TiDB Vector Search to return a list of matching countries, each with an overview and a list of top cities, which have nearby hotels and flight prices.</p>
          </div>
      </div>
    </article>
  </motion.div>
  )
}
export function HorrorGameProjectCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
      <img src="./scpicon.jpg" width={32} />
      <h3 className="text-xl font-semibold tracking-tighter">SCP: Hours To Go</h3>
    </div>
    <div>
      <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
      <img className="h-5" src="https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/unreal%20engine-black?logo=unreal%20engine&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/steamworks%20api-1b2838?style=for-the-badge&logo=steam&logoColor=white" />
          </div>
          <h5 className="text-sm tracking-tighter font-semibold text-center">March 2023 - June 2024</h5>
          <div className="flex gap-0.5 justify-center">
          <a target="_blank" className="cardLink flex gap-0.5" href="https://store.steampowered.com/app/2795370/SCP_Hours_to_Go/">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">Link</h5>
          </a>
          </div>
        </div>
      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>A survival horror escape room game based on the SCP Foundation Wiki. A catastrophic event shuts down the facility, leaving you alone in the security room. Solve puzzles and contain loose SCPs to escape, or survive for as long as possible for a high score. </p>
          </div>
      </div>
    </article>
    </motion.div>
  )
}
export function FightingGameProjectCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
      <img src="./rhythmofknighticon.png" width={32} />
      <h3 className="text-xl font-semibold tracking-tighter">Rhythm of the Knight</h3>
    </div>
    <div>
      <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
          <img className="h-5" src="https://img.shields.io/badge/c%23-68217A.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDEyOCAxMjgiPgo8cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTE3LjUgMzMuNWwuMy0uMmMtLjYtMS4xLTEuNS0yLjEtMi40LTIuNmwtNDguMy0yNy44Yy0uOC0uNS0xLjktLjctMy4xLS43LTEuMiAwLTIuMy4zLTMuMS43bC00OCAyNy45Yy0xLjcgMS0yLjkgMy41LTIuOSA1LjR2NTUuN2MwIDEuMS4yIDIuMy45IDMuNGwtLjIuMWMuNS44IDEuMiAxLjUgMS45IDEuOWw0OC4yIDI3LjljLjguNSAxLjkuNyAzLjEuNyAxLjIgMCAyLjMtLjMgMy4xLS43bDQ4LTI3LjljMS43LTEgMi45LTMuNSAyLjktNS40di01NS44Yy4xLS44IDAtMS43LS40LTIuNnptLTUzLjUgNzBjLTIxLjggMC0zOS41LTE3LjctMzkuNS0zOS41czE3LjctMzkuNSAzOS41LTM5LjVjMTQuNyAwIDI3LjUgOC4xIDM0LjMgMjBsLTEzIDcuNWMtNC4yLTcuNS0xMi4yLTEyLjUtMjEuMy0xMi41LTEzLjUgMC0yNC41IDExLTI0LjUgMjQuNXMxMSAyNC41IDI0LjUgMjQuNWM5LjEgMCAxNy4xLTUgMjEuMy0xMi40bDEyLjkgNy42Yy02LjggMTEuOC0xOS42IDE5LjgtMzQuMiAxOS44em01MS00MS41aC0zLjJsLS45IDRoNC4xdjVoLTVsLTEuMiA2aC00LjlsMS4yLTZoLTMuOGwtMS4yIDZoLTQuOGwxLjItNmgtMi41di01aDMuNWwuOS00aC00LjR2LTVoNS4zbDEuMi02aDQuOWwtMS4yIDZoMy44bDEuMi02aDQuOGwtMS4yIDZoMi4ydjV6TTEwMi4zIDY2aDMuOGwuOS00aC0zLjh6Ii8+Cjwvc3ZnPg==&style=for-the-badge" />
          <img className="h-5" src="https://img.shields.io/badge/unity%20engine-black?logo=unity&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/photon%20engine-004480.svg?logo=data:image/svg%2bxml;base64,PHN2ZyBoZWlnaHQ9IjgwIiB3aWR0aD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHZpZXdCb3g9IjE0LjQyIDYuNjggNzYuMjcgNzYuMjciPgogIDxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0zNi45NCw1OS4yNmMuMTguMi4zOC40LjU3LjU5bC42LjU4LTEwLjc0LDEzYy0uNjEtLjU0LTEuMjEtMS4xLTEuNzktMS42OFMyNC40NCw3MC42MSwyMy45MSw3MGwxMy0xMC43NFpNNDEuNDMsNjNsLTgsMTQuODdhMzcsMzcsMCwwLDEtNC4wNy0yLjcyTDQwLjA1LDYyYy40NS4zMy45MS42MywxLjM4LjkyWm0tNy03Yy4yOC40Ni41OS45Mi45MiwxLjM3TDIyLjI2LDY4YTM3LjMyLDM3LjMyLDAsMCwxLTIuNzItNC4wNmwxNC44OC04Wm0xMC43Niw4LjgzTDQwLjI0LDgwLjkyYTM4LjI5LDM4LjI5LDAsMCwxLTQuNTEtMS44N2w3LjkyLTE0LjkxcS43Ni4zNSwxLjUzLjYzWk0zMi42LDUyLjE4cS4yOC43OC42MywxLjUzTDE4LjMyLDYxLjY0YTM2LjE2LDM2LjE2LDAsMCwxLTEuODctNC41MkwzMi42LDUyLjE4Wk00OS4yMiw2NS44MmwtMS42OSwxNi44YTM5LjE3LDM5LjE3LDAsMCwxLTQuOC0xTDQ3LjYsNjUuNWMuNTMuMTMsMS4wNy4yMywxLjYyLjMyWk0zMS41NSw0OC4xNWMuMDguNTQuMTksMS4wOC4zMiwxLjYyTDE1LjcsNTQuNjNhMzcuNTcsMzcuNTcsMCwwLDEtLjk1LTQuNzlsMTYuOC0xLjY5Wk0zMS4zLDQ0YzAsLjU1LDAsMS4xMSwwLDEuNjZMMTQuNSw0Ny4yOWEzOCwzOCwwLDAsMSwwLTQuODlMMzEuMyw0NFpNNTMuMzgsNjYuMDYsNTUsODIuODdhMzkuODksMzkuODksMCwwLDEtNC44OSwwbDEuNjItMTYuODFhMTUuMTQsMTUuMTQsMCwwLDAsMS42NSwwWm00LjEzLS41Niw0Ljg3LDE2LjE3YTM5LjE3LDM5LjE3LDAsMCwxLTQuOCwxbC0xLjY5LTE2LjhjLjU0LS4wOSwxLjA5LS4xOSwxLjYyLS4zMlpNMzEuODcsMzkuODVjLS4xMy41NC0uMjQsMS4wOC0uMzIsMS42M2wtMTYuOC0xLjdBMzcuNTcsMzcuNTcsMCwwLDEsMTUuNywzNWwxNi4xNyw0Ljg2Wk02MS40Niw2NC4xNGw3LjkyLDE0LjkxYTM5LjQ2LDM5LjQ2LDAsMCwxLTQuNTIsMS44N0w1OS45Myw2NC43N3EuNzYtLjI4LDEuNTMtLjYzWm0tMjguMi0yOC4zYy0uMjMuNS0uNDUsMS0uNjQsMS41M2wtMTYuMTMtNWEzNy44NiwzNy44NiwwLDAsMSwxLjg5LTQuNTJsMTQuODgsOFpNNjUuMDUsNjIsNzUuNzQsNzUuMTFhNDAsNDAsMCwwLDEtNC4wNywyLjcyTDYzLjY4LDYzYy40Ny0uMjkuOTItLjU5LDEuMzctLjkyWk0zNS4zNSwzMi4zYy0uMzMuNDUtLjY0LjktLjkyLDEuMzdsLTE0Ljg3LThhMzkuMzcsMzkuMzcsMCwwLDEsMi43Mi00LjA2TDM1LjM1LDMyLjNaTTgxLjIsNzBjLS41NC42MS0xLjA5LDEuMi0xLjY3LDEuNzhzLTEuMTgsMS4xNC0xLjc5LDEuNjhMNjcsNjAuNDNsLjYtLjU4LjU3LS41OUw4MS4yLDcwWk0yNy4zNywxNi4xN2wxMC43NCwxMy0uNi41OGMtLjE5LjE5LS4zOS4zOS0uNTcuNTlsLTEzLTEwLjc0Yy41My0uNiwxLjA5LTEuMiwxLjY3LTEuNzhzMS4xOC0xLjE0LDEuNzktMS42N1ptNTguMiw0Ny43NkEzNy4zMiwzNy4zMiwwLDAsMSw4Mi44NSw2OEw2OS43Nyw1Ny4zMWMuMzMtLjQ1LjY0LS45MS45Mi0xLjM3bDE0Ljg4LDhaTTMzLjQ0LDExLjhsOCwxNC44N2MtLjQ3LjI5LS45My42LTEuMzguOTJMMjkuMzcsMTQuNTJhMzcsMzcsMCwwLDEsNC4wNy0yLjcyWk04OC42Niw1Ny4xMmEzNi4xNiwzNi4xNiwwLDAsMS0xLjg3LDQuNTJMNzEuODgsNTMuNzFxLjM0LS43NS42My0xLjUzbDE2LjE1LDQuOTRaTTQwLjI4LDguNjksNDUuMiwyNC44NXEtLjc4LjI4LTEuNTMuNjNMMzUuNzYsMTAuNTZhMzkuNDYsMzkuNDYsMCwwLDEsNC41Mi0xLjg3Wk05MC4zNiw0OS44NGEzNy41NywzNy41NywwLDAsMS0xLDQuNzlMNzMuMjQsNDkuNzdjLjEzLS41NC4yNC0xLjA4LjMyLTEuNjJsMTYuOCwxLjY5Wk00Ny41Myw3LDQ5LjIyLDIzLjhjLS41NS4wOS0xLjA5LjItMS42Mi4zMkw0Mi43Myw4QTM5LjE0LDM5LjE0LDAsMCwxLDQ3LjUzLDdaTTkwLjYxLDQyLjM3YTM2LjEyLDM2LjEyLDAsMCwxLDAsNC44OGwtMTYuOC0xLjYxYzAtLjU1LDAtMS4xLDAtMS42NmwxNi44LTEuNjFaTTU1LDYuNzUsNTMuMzgsMjMuNTZxLS44MywwLTEuNjUsMEw1MC4xMSw2Ljc1YTM5Ljg5LDM5Ljg5LDAsMCwxLDQuODksMFpNODkuNDEsMzVhMzcuNTcsMzcuNTcsMCwwLDEsMSw0Ljc5bC0xNi44LDEuN2MtLjA4LS41NS0uMTktMS4wOS0uMzItMS42M0w4OS40MSwzNVptLTI3LTI3TDU3LjUxLDI0LjEyYy0uNTMtLjEyLTEuMDgtLjIzLTEuNjItLjMyTDU3LjU4LDdhMzkuMTQsMzkuMTQsMCwwLDEsNC44Ljk0Wm03LDIuNjJMNjEuNDYsMjUuNDljLS41MS0uMjQtMS0uNDUtMS41My0uNjRMNjQuODYsOC43YTM5LjQ2LDM5LjQ2LDAsMCwxLDQuNTIsMS44N1pNODYuNzgsMjhhMzcuNzQsMzcuNzQsMCwwLDEsMS44Nyw0LjUybC0xNi4xNCw1Yy0uMTktLjUxLS40MS0xLS42NC0xLjUzTDg2Ljc4LDI4Wk03NS43MSwxNC41LDY1LDI3LjU4Yy0uNDUtLjMyLS45MS0uNjMtMS4zOC0uOTJsOC0xNC44OGEzNywzNywwLDAsMSw0LjA3LDIuNzJabTcuMSw3LjA4YTM4LjIsMzguMiwwLDAsMSwyLjcyLDQuMDVsLTE0Ljg2LDhjLS4yOS0uNDctLjU5LS45My0uOTItMS4zOGwxMy4wNi0xMC43Wm0tNS4wNy01LjQxYy42MS41MywxLjIsMS4wOSwxLjc5LDEuNjdTODAuNjYsMTksODEuMiwxOS42MmwtMTMsMTAuNzVxLS4yOC0uMzItLjU3LS42bC0uNi0uNTgsMTAuNzQtMTNaIi8+Cjwvc3ZnPg==&style=for-the-badge" />
          </div>
          <h5 className="text-sm tracking-tighter text-center font-semibold">March 2021 - May 2021</h5>
          <div className="flex gap-0.5 justify-center">
          <a target="_blank" className="cardLink flex gap-0.5" href="https://themangoeffect.itch.io/rhythm-of-the-knight">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">Link</h5>
          </a> 
          </div>
        </div>
      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>A rhythm-based retro-style fighting game. Use a sword and shield and fly around the map, fighting your nemesis on the rhythm. When the rhythm bar hits green, attack! Online 1v1 is also available, just write a code in the room ID for the game room. </p>
          </div>
      </div>
    </article>
    </motion.div>
  )
}
export function PrototypeGameCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
      <img src="./prototypeimg.png" width={32} />
      <h3 className="text-xl font-semibold tracking-tighter">PR0707YP3</h3>
    </div>
    <div>
      <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
          <img className="h-5" src="https://img.shields.io/badge/c%23-68217A.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDEyOCAxMjgiPgo8cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTE3LjUgMzMuNWwuMy0uMmMtLjYtMS4xLTEuNS0yLjEtMi40LTIuNmwtNDguMy0yNy44Yy0uOC0uNS0xLjktLjctMy4xLS43LTEuMiAwLTIuMy4zLTMuMS43bC00OCAyNy45Yy0xLjcgMS0yLjkgMy41LTIuOSA1LjR2NTUuN2MwIDEuMS4yIDIuMy45IDMuNGwtLjIuMWMuNS44IDEuMiAxLjUgMS45IDEuOWw0OC4yIDI3LjljLjguNSAxLjkuNyAzLjEuNyAxLjIgMCAyLjMtLjMgMy4xLS43bDQ4LTI3LjljMS43LTEgMi45LTMuNSAyLjktNS40di01NS44Yy4xLS44IDAtMS43LS40LTIuNnptLTUzLjUgNzBjLTIxLjggMC0zOS41LTE3LjctMzkuNS0zOS41czE3LjctMzkuNSAzOS41LTM5LjVjMTQuNyAwIDI3LjUgOC4xIDM0LjMgMjBsLTEzIDcuNWMtNC4yLTcuNS0xMi4yLTEyLjUtMjEuMy0xMi41LTEzLjUgMC0yNC41IDExLTI0LjUgMjQuNXMxMSAyNC41IDI0LjUgMjQuNWM5LjEgMCAxNy4xLTUgMjEuMy0xMi40bDEyLjkgNy42Yy02LjggMTEuOC0xOS42IDE5LjgtMzQuMiAxOS44em01MS00MS41aC0zLjJsLS45IDRoNC4xdjVoLTVsLTEuMiA2aC00LjlsMS4yLTZoLTMuOGwtMS4yIDZoLTQuOGwxLjItNmgtMi41di01aDMuNWwuOS00aC00LjR2LTVoNS4zbDEuMi02aDQuOWwtMS4yIDZoMy44bDEuMi02aDQuOGwtMS4yIDZoMi4ydjV6TTEwMi4zIDY2aDMuOGwuOS00aC0zLjh6Ii8+Cjwvc3ZnPg==&style=for-the-badge" />
          <img className="h-5" src="https://img.shields.io/badge/unity%20engine-black?logo=unity&style=for-the-badge&logoColor=white" />
          </div>
          <h5 className="text-sm tracking-tighter text-center font-semibold">June 2021 - July 2021</h5>
          <div className="flex gap-0.5 justify-center">
          <a target="_blank" className="cardLink flex gap-0.5" href="https://themangoeffect.itch.io/pr0707yp3">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">Link</h5>
          </a> 
          </div>
        </div>
      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>Play as PR0707YP3, a robot in need of a power source. Collect power along your journey as you shoot aliens and drones. Save your ammo, and don't run out of power.</p>
          </div>
      </div>
    </article>
    </motion.div>
  )
}
export function SpiritBoxGameCard(){
  return (
    <motion.div initial={{ y: 10, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ default: { type: "spring" },
    opacity: { ease: "linear" }, duration: 0.15 }} className="flex justify-center backdrop-blur-lg m-0 mt-4 md:m-4 p-4 shadow-lg rounded-xl h-100 md:h-96">
    <article className="w-4xl">
    <div className="flex items-start justify-center gap-2">
      <img src="./spiritbox.png" width={32} />
      <h3 className="text-xl font-semibold tracking-tighter">Protect the Spirit Box</h3>
    </div>
    <div>
      <div className="flex flex-wrap items-start justify-start gap-1 pt-2 pb-3">
          <img className="h-5" src="https://img.shields.io/badge/c%23-68217A.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDEyOCAxMjgiPgo8cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTE3LjUgMzMuNWwuMy0uMmMtLjYtMS4xLTEuNS0yLjEtMi40LTIuNmwtNDguMy0yNy44Yy0uOC0uNS0xLjktLjctMy4xLS43LTEuMiAwLTIuMy4zLTMuMS43bC00OCAyNy45Yy0xLjcgMS0yLjkgMy41LTIuOSA1LjR2NTUuN2MwIDEuMS4yIDIuMy45IDMuNGwtLjIuMWMuNS44IDEuMiAxLjUgMS45IDEuOWw0OC4yIDI3LjljLjguNSAxLjkuNyAzLjEuNyAxLjIgMCAyLjMtLjMgMy4xLS43bDQ4LTI3LjljMS43LTEgMi45LTMuNSAyLjktNS40di01NS44Yy4xLS44IDAtMS43LS40LTIuNnptLTUzLjUgNzBjLTIxLjggMC0zOS41LTE3LjctMzkuNS0zOS41czE3LjctMzkuNSAzOS41LTM5LjVjMTQuNyAwIDI3LjUgOC4xIDM0LjMgMjBsLTEzIDcuNWMtNC4yLTcuNS0xMi4yLTEyLjUtMjEuMy0xMi41LTEzLjUgMC0yNC41IDExLTI0LjUgMjQuNXMxMSAyNC41IDI0LjUgMjQuNWM5LjEgMCAxNy4xLTUgMjEuMy0xMi40bDEyLjkgNy42Yy02LjggMTEuOC0xOS42IDE5LjgtMzQuMiAxOS44em01MS00MS41aC0zLjJsLS45IDRoNC4xdjVoLTVsLTEuMiA2aC00LjlsMS4yLTZoLTMuOGwtMS4yIDZoLTQuOGwxLjItNmgtMi41di01aDMuNWwuOS00aC00LjR2LTVoNS4zbDEuMi02aDQuOWwtMS4yIDZoMy44bDEuMi02aDQuOGwtMS4yIDZoMi4ydjV6TTEwMi4zIDY2aDMuOGwuOS00aC0zLjh6Ii8+Cjwvc3ZnPg==&style=for-the-badge" />
          <img className="h-5" src="https://img.shields.io/badge/unity%20engine-black?logo=unity&style=for-the-badge&logoColor=white" />
          <img className="h-5" src="https://img.shields.io/badge/steamvr-1b2838?style=for-the-badge&logo=steam&logoColor=white" />
          </div>
          <h5 className="text-sm tracking-tighter text-center font-semibold">April 2021 - August 2021</h5>
          <div className="flex gap-0.5 justify-center">
          <a target="_blank" className="cardLink flex gap-0.5" href="https://themangoeffect.itch.io/protect-the-spirit-box">
          <svg width="20" height="20" viewBox="0 -960 960 960" fill="black" className="dark:fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path>
          </svg>
          <h5 className="text-sm tracking-tighter">Link</h5>
          </a> 
          </div>
        </div>
      <div className="block h-full rounded-lg">
          <div className="p-3 text-xs/5 font-medium text-gray-900 dark:text-gray-100">
            <p>Welcome, spirit! You will be shortly teleported to the island. Your mission is to protect the valuable spirit box from waves of monsters. Weapons will be provided. Survive as many waves as you can. A SteamVR build is also available.</p>
          </div>
      </div>
    </article>
    </motion.div>
  )
}
export function NVIDIAProjectCard( ){
  return (
    <CareerCard
      imageSrc="./nvidia.svg"
      companyName="NVIDIA"
      role="System Software Engineer Intern"
      team="DirectX Driver Performance"
      date="August 2026 - November 2026"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/directx-71a900.svg?style=for-the-badge&logoColor=white&logoSize=auto&logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMyAyIDEwNiA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0ibSA0Ljc0Njc3MzksNTYuMjYyNjgxIGMgLTAuMzQ5MTg5LC00LjE2NTEyIDAuMDE1OTIsLTYuMjgzNjkgMS4zNzczMjUsLTcuOTkxOTQgMC42Njg4NTgsLTAuODM5MjYgMi4wNDk1NDMsLTIuNTg1NTYgMy4wNjgxODksLTMuODgwNjUgMS4wMTg2NDYxLC0xLjI5NTA5IDMuNzMyMTE1MSwtNC42ODUyNyA2LjAyOTkzMTEsLTcuNTMzNzIgbCA0LjE3Nzg0OSwtNS4xNzkgLTUuNDYwNDQ4LC02LjgxNTM1IGMgLTMuMDAzMjQ3LC0zLjc0ODQ0IC02LjI2NDc5NTEsLTcuODAwMDEgLTcuMjQ3ODg1MSwtOS4wMDM1IC0xLjk4NDU4NCwtMi40Mjk1MSAtMi4zMTUyNTYsLTMuOTQ2MzUgLTEuOTQwNTA2LC04LjkwMTM5MDMgbCAwLjE1MTgxMywtMi4wMDczMyBoIDguMjc0NjA2MSBjIDguMjc0NjA2LDAgOC4yNzQ2MDYsMCA4Ljg2Mzc3NywwLjk1MzMgMC4zMjQwNDMsMC41MjQzMiAwLjk0MzA2NSwxLjE2ODUyIDEuMzc1NjAyLDEuNDMxNTYgMC45MTQ2MzMsMC41NTYyMiAyLjg0MDg4NiwyLjgwMjk3MDMgMi44NDA4ODYsMy4zMTM1NzAzIDAsMC4xOTIwMyAwLjg3MzMxNywxLjIyMDg2IDEuOTQwNzA0LDIuMjg2MjkgMS4wNjczODcsMS4wNjU0NCAyLjI1NTE4NywyLjM1Mzg4IDIuNjM5NTU2LDIuODYzMiAwLjY5ODg1MSwwLjkyNjA0IDAuNjk4ODUxLDAuOTI2MDQgMS41NDQ5NTMsLTAuMTMyMjkgMC40NjUzNTYsLTAuNTgyMDkgMS42ODg1NzEsLTEuODc2MjggMi43MTgyNTYsLTIuODc2IDEuMDI5Njg2LC0wLjk5OTcxIDEuODM4MDIxLC0xLjkzNTU1IDEuNzk2MzAyLC0yLjA3OTY0IC0wLjEwODAzNSwtMC4zNzMxMyAyLjAxOTk3NywtMy4wNjU3MjAzIDIuNTU3ODEzLC0zLjIzNjQyMDMgMC4yNDY4MzQsLTAuMDc4MyAwLjg5NjYzNCwtMC42NzgyIDEuNDQzOTg0LC0xLjMzMzAxIDAuOTk1MTksLTEuMTkwNTYgMC45OTUxOSwtMS4xOTA1NiA5LjA1MTgxLC0xLjE5MDU2IGggOC4wNTY2MTYgdiAxLjE3NTAxIGMgMCwwLjY0NjI2IDAuMTE5MDYsMS4yNDg2IDAuMjY0NTgsMS4zMzg1MyAwLjM4ODU0LDAuMjQwMTMgMC4zMzcxLDMuMjM5MDMwMyAtMC4wNTc4LDMuMzcwNjcwMyAtMC4yNDk5OCwwLjA4MzMgLTAuMjQxOTMsMC4zNTEzMiAwLjAzNTksMS4xOTMwNCAwLjM1ODI3LDEuMDg1NTggMC4zNTgyNywxLjA4NTU4IC03LjA5NTQ2LDEwLjM2NjQ5IGwgLTcuNDUzNzM2LDkuMjgwOSAyLjc5MjEyLDMuNTA0ODcgYyA0LjQ1NDgwNiw1LjU5MiA3LjI1NzA2Niw5LjA3NDk1IDkuNTUyMDc2LDExLjg3MjM3IDIuMTM4NjcsMi42MDY4NSAyLjEzODY3LDIuNjA2ODUgMi4wMjA1OCw0LjAzMDg3IC0wLjA3MzIsMC44ODMyMSAtMC4wMDYsMS40OTMxNSAwLjE3NjQzLDEuNjA2MDQgMC4zNjYwOSwwLjIyNjI2IDAuMzkxODEsMi45Njk4NiAwLjAyOTksMy4xOTM1MSAtMC4xNDU1MiwwLjA4OTkgLTAuMjY0NTgsMC42MzI3NCAtMC4yNjQ1OCwxLjIwNjI0IDAsMS43NTI1NSAtMTUuNzk4OTQ2LDEuNjE4MyAtMTcuNDA2MzQ2LC0wLjE0NzkxIC0wLjU5NTk2LC0wLjY1NDg1IC0xLjE5NTEwMSwtMS4xOTA2MyAtMS4zMzE0MjksLTEuMTkwNjMgLTAuMzI1MjU5LDAgLTIuNDcwNjk3LC0yLjc4NDc5IC0yLjM3MjY1OCwtMy4wNzk3MyAwLjExMzA3MiwtMC4zNDAxNiAtMS42Nzg3NTEsLTIuNDc2NTIgLTIuMDc3MTI1LC0yLjQ3NjUyIC0wLjE4OTY1OCwwIC0wLjk2Njc3MywtMC43NzYxMSAtMS43MjY5MjMsLTEuNzI0NyAtMS42MTU4NzQsLTIuMDE2NDQgLTEuMzgxNCwtMi4wMjE3NyAtMy4xMjM1MjUsMC4wNzExIC0wLjc1NzA5NSwwLjkwOTUgLTEuNTI0ODk5LDEuNjUzNjQgLTEuNzA2MjMxLDEuNjUzNjQgLTAuNDEzNjM0LDAgLTIuMDA1NzU3LDEuOTU0NjEgLTIuMDA1NzU3LDIuNDYyNDEgMCwwLjUwMTEyIC0yLjA4NTg1MiwzLjA0ODQgLTIuNjQwMjk2LDMuMjI0MzggLTAuMjQwMTI4LDAuMDc2MiAtMC43ODYwOTMsMC42MTA5OSAtMS4yMTMyNTUsMS4xODgzOSAtMC43NzY2NTgsMS4wNDk4MiAtMC43NzY2NTgsMS4wNDk4MiAtOS4xMzg4MDQsMS4wNTYwNyBsIC04LjM2MjE0NjEsMC4wMDYgeiBtIDU3LjM5ODQ5MzEsMC4wMTgxIGMgLTAuMzM2OTMsLTMuNjI1MTggMC4wMjg3LC02LjMwMzYzIDEuMDczMjksLTcuODYxODEgMS40NDIwOCwtMi4xNTExNSAxLjQ1MzI3LC0zMS42MzA3NSAwLjAxMjcsLTMzLjUxNzM3IC0xLjAzNjk3LC0xLjM1ODA4IC0xLjQwNzc3LC00LjA5MTQ3IC0xLjA4MDQsLTcuOTY0MjYwMyBsIDAuMTY4LC0xLjk4NzUyIGggMTAuMzc0MTggMTAuMzc0MTkgbCAwLjE1NzU2LDIuMDUwNTIgYyAwLjMzMTMsNC4zMTE3MzAzIDAuMDM3OSw2LjYxMjg5MDMgLTEuMDA1NjksNy44ODY0MDAzIC0xLjQ2MTcyLDEuNzgzODQgLTEuNDYwMDUsMzEuNDYwMTggMC4wMDIsMzMuNDk1MDggMS4wMzg1MSwxLjQ0NTUzIDEuMzQwNTEsMy43OTI4NyAxLjAwNzUyLDcuODMxMDIgbCAtMC4xNTgxOCwxLjkxODIzIGggLTEwLjM3NjU2IC0xMC4zNzY1NiB6IG0gMjQuODg2OTksLTAuMDY3OSBjIC0wLjMzNTY2LC00LjIxMzMzIC0wLjA2MzcsLTYuNTA2MzYgMC45MzA5OSwtNy44NTAwMSAxLjQwMzc3LC0xLjg5NjIxIDEuMzg2NDgsLTMxLjUyMDExIC0wLjAxOTUsLTMzLjQ3Nzk1IC0wLjk5MzI1LC0xLjM4MzA4IC0xLjIxMjI4LC0zLjI1NTA2IC0wLjkwNzAyLC03Ljc1MjI0MDMgbCAwLjE0ODE2LC0yLjE4MjgyIGggMTAuNDE0NjUgMTAuNDE0NjYzIHYgNC4yNjQwMyBjIDAsNC4yNjQwNDAzIDAsNC4yNjQwNDAzIC0wLjk2NTkyLDUuNTc5ODgwMyAtMS41MjA3LDIuMDcxNjEgLTEuNTIyNTcsMzEuMzc5MTggLTAuMDAyLDMzLjY2OTExIDAuOTY4MDYsMS40NTgwMSAwLjk2ODA2LDEuNDU4MDEgMC45NjgwNiw1LjU2MzEyIHYgNC4xMDUxMSBIIDk3LjU5OTc4NyA4Ny4xODUyNDcgWiIgLz48L3N2Zz4="
      ]}
      description="Reduced per-frame overhead in the D3D12 user-mode driver's Present path via conditional GPU recording, decoupled CPU work, and reworked bookkeeping"
    />
  )
}
export function GoogleProjectCard( ){
  return (
    <CareerCard
      imageSrc="./google.png"
      companyName="Google"
      role="Software Engineer Intern"
      team="Host Networking"
      date="May 2026 - August 2026"
      languages={[
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/bazel-43A047?logo=bazel&style=for-the-badge&logoColor=white&logoSize=auto",
        "https://img.shields.io/badge/protobuf-4081ec.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iNTEyIiB3aWR0aD0iNTEyIiB2aWV3Qm94PSIxMCAwIDM5MCAzMDAiIGZpbGw9IndoaXRlIj48cGF0aCBkPSJtNTggODEgMzMtNDVoOTBsLTc4IDEwNWgtNDV6IiAvPjxwYXRoIGQ9Im0zMDIgMTM2aDQ3djYxbC0zNCA0NGgtODh6IiAvPjxwYXRoIGQ9Im0xOSAxMzljMC01LjQxNTEgMC4wOTY3Mi01LjQ1NCAzOS01OGwxMjMgMTYwaC04OGMtNzMuOTU1LTk1Ljc2NC03NC05NS44NzgtNzQtMTAyeiIgLz48cGF0aCBkPSJtMjI3IDM2aDg3YzcyLjggOTUuMTE4IDc1Ljk0OSA5OC42MzUgNzYgMTAzIDAuMDUxMyA0LjM2NDUtMC42MzUzOSA2LjM2MjItNDEgNTh6IiAvPjwvc3ZnPg==&style=for-the-badge&logoColor=white&logoSize=auto"
      ]}
      description="Built deterministic test synchronization, fast-path profiling, and latency micro-optimizations for Google's kernel-bypass networking stack"
    />
  )
}
export function HubSpotProjectCard( ){
  return (
    <CareerCard
      imageSrc="./hubspot.svg"
      companyName="HubSpot"
      role="Software Engineer Intern"
      team="Automation Observability Backend"
      date="January 2026 - April 2026"
      languages={[
        "https://img.shields.io/badge/java-5382A1.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iMzUwcHgiIGhlaWdodD0iMzUwcHgiIHZpZXdCb3g9IjAgMCAyNTYgMzQ2IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik04Mi41NTM5NDkxLDI2Ny40NzI1MjQgQzgyLjU1Mzk0OTEsMjY3LjQ3MjUyNCA2OS4zNTU1MiwyNzUuMTQ3ODY5IDkxLjk0NjgyMTgsMjc3Ljc0NTEwNSBDMTE5LjMxNTU0OSwyODAuODY3Mzc1IDEzMy4zMDMzODksMjgwLjQxOTYwNyAxNjMuNDYzOTEzLDI3NC43MTEyNzMgQzE2My40NjM5MTMsMjc0LjcxMTI3MyAxNzEuMzkzMzk2LDI3OS42ODMyNTggMTgyLjQ2NzQ5MSwyODMuOTg5NjQ0IEMxMTQuODU1NTY0LDMxMi45NjY5ODIgMjkuNDQ4Mzc4MiwyODIuMzExMjE1IDgyLjU1Mzk0OTEsMjY3LjQ3MjUyNCIvPjxwYXRoIGQ9Ik03NC4yOTIxMzA5LDIyOS42NTg5OTYgQzc0LjI5MjEzMDksMjI5LjY1ODk5NiA1OS40ODg4MTQ1LDI0MC42MTY3MjcgODIuMDk2ODcyNywyNDIuOTU1MTcxIEMxMTEuMzMzMDA0LDI0NS45NzEzMTYgMTM0LjQyMTQxMSwyNDYuMjE4MDA3IDE3NC4zNzMyMzYsMjM4LjUyNDk3NSBDMTc0LjM3MzIzNiwyMzguNTI0OTc1IDE3OS44OTkxMTMsMjQ0LjEyNzE4NSAxODguNTg4MjE4LDI0Ny4xOTA4MDcgQzEwNi44NDEzNjcsMjcxLjA5NDY5MSAxNS43OTAwOCwyNDkuMDc1ODk4IDc0LjI5MjEzMDksMjI5LjY1ODk5NiIvPjxwYXRoIGQ9Ik0xNDMuOTQxODE4LDE2NS41MTQ3MDUgQzE2MC42MDEzNjcsMTg0LjY5NTE1NiAxMzkuNTY0Njg0LDIwMS45NTUxNDIgMTM5LjU2NDY4NCwyMDEuOTU1MTQyIEMxMzkuNTY0Njg0LDIwMS45NTUxNDIgMTgxLjg2NjEyNCwxODAuMTE3ODc2IDE2Mi40Mzg5ODIsMTUyLjc3MjQyMiBDMTQ0LjI5NDYzMywxMjcuMjcxMDk4IDEzMC4zODAzMzUsMTE0LjYwMDQ5NSAyMDUuNzA2NzA1LDcwLjkxMzg2MTggQzIwNS43MDY3MDUsNzAuOTEzODYxOCA4Ny40NjkxNDkxLDEwMC40NDQxNiAxNDMuOTQxODE4LDE2NS41MTQ3MDUiLz48cGF0aCBkPSJNMjMzLjM2NDAxNSwyOTUuNDQxNjg3IEMyMzMuMzY0MDE1LDI5NS40NDE2ODcgMjQzLjEzMTExMywzMDMuNDg5Mzk2IDIyMi42MDczNiwzMDkuNzE1MzE2IEMxODMuNTgwODU4LDMyMS41Mzc4NjIgNjAuMTc0ODk0NSwzMjUuMTA3ODk4IDI1Ljg5MzIzNjQsMzEwLjE4NjM1NiBDMTMuNTY5ODYxOCwzMDQuODI1MjUxIDM2LjY3OTY4LDI5Ny4zODU0MjUgNDMuOTQ5MTQ5MSwyOTUuODI0MjkxIEM1MS41MzA0NzI3LDI5NC4xODAzMDUgNTUuODYyOTIzNiwyOTQuNDg2NTc1IDU1Ljg2MjkyMzYsMjk0LjQ4NjU3NSBDNDIuMTU4MDgsMjg0LjgzMjExNiAtMzIuNzE5NTkyNywzMTMuNDQzNjA3IDE3LjgyODc3MDksMzIxLjYzNzQ2OSBDMTU1LjY4MTUxMywzNDMuOTkzMjUxIDI2OS4xMjExNjQsMzExLjU3MDYxOCAyMzMuMzY0MDE1LDI5NS40NDE2ODciLz48cGF0aCBkPSJNODguOTAwODg3MywxOTAuNDc5ODI1IEM4OC45MDA4ODczLDE5MC40Nzk4MjUgMjYuMTI4NzU2NCwyMDUuMzg5MjY1IDY2LjY3MTcwOTEsMjEwLjgwMzQzMyBDODMuNzkwMTk2NCwyMTMuMDk1MzMxIDExNy45MTU0NjIsMjEyLjU3NjgxNSAxNDkuNzAyMjg0LDIwOS45MTM0ODQgQzE3NS42ODAyMzMsMjA3LjcyMjEyNCAyMDEuNzY1MjM2LDIwMy4wNjI5MjQgMjAxLjc2NTIzNiwyMDMuMDYyOTI0IEMyMDEuNzY1MjM2LDIwMy4wNjI5MjQgMTkyLjYwNTA5MSwyMDYuOTg1Nzc1IDE4NS45Nzc5NDksMjExLjUxMDkyNCBDMTIyLjIzMzk0OSwyMjguMjc1NjY1IC0wLjkwNzYzNjM2NCwyMjAuNDc2NTA5IDM0LjU0MzI0MzYsMjAzLjMyODIzMyBDNjQuNTI0MTAxOCwxODguODM1ODQgODguOTAwODg3MywxOTAuNDc5ODI1IDg4LjkwMDg4NzMsMTkwLjQ3OTgyNSIvPjxwYXRoIGQ9Ik0yMDEuNTA2NDQ0LDI1My40MjIzMTMgQzI2Ni4zMDUxNjQsMjE5Ljc1MDQgMjM2LjM0NDc4NSwxODcuMzkyIDIxNS40MzI4NDQsMTkxLjc1MTQ0NyBDMjEwLjMwNzI1OCwxOTIuODE4MjY5IDIwOC4wMjE4NzYsMTkzLjc0MjY2MiAyMDguMDIxODc2LDE5My43NDI2NjIgQzIwOC4wMjE4NzYsMTkzLjc0MjY2MiAyMDkuOTI0NjU1LDE5MC43NjE4OTEgMjEzLjU1ODkyNCwxODkuNDcxNjUxIEMyNTQuOTI5NDU1LDE3NC45MjcxMjcgMjg2Ljc0NjA2NSwyMzIuMzY4ODczIDIwMC4yMDQxMDIsMjU1LjExOTM2IEMyMDAuMjA0MTAyLDI1NS4xMjAyOTEgMjAxLjIwNjY5MSwyNTQuMjIzODI1IDIwMS41MDY0NDQsMjUzLjQyMjMxMyIvPjxwYXRoIGQ9Ik0xNjIuNDM4OTgyLDAuMzcxNDMyNzI3IEMxNjIuNDM4OTgyLDAuMzcxNDMyNzI3IDE5OC4zMjU1MjcsMzYuMjcwMDggMTI4LjQwMjE1Myw5MS40NzIwNTgyIEM3Mi4zMzA3MDU1LDEzNS43NTM1NDIgMTE1LjYxNjExNiwxNjEuMDAxNjU4IDEyOC4zNzg4OCwxODkuODQ4NjY5IEM5NS42NDkwNDczLDE2MC4zMTgzNzEgNzEuNjI5NzMwOSwxMzQuMzIyNzM1IDg3Ljc0Mzc2NzMsMTEwLjEyODQwNyBDMTExLjM5NTM3NSw3NC42MTMyOTQ1IDE3Ni45MTgzNDIsNTcuMzk0MjY5MSAxNjIuNDM4OTgyLDAuMzcxNDMyNzI3Ii8+PHBhdGggZD0iTTk1LjI2ODMwNTUsMzQ0LjY2NTM2NyBDMTU3LjQ2Njk5NiwzNDguNjQ2ODY1IDI1Mi45ODAxMzEsMzQyLjQ1NjMyIDI1NS4yNDIyNCwzMTMuMDI1NjI5IEMyNTUuMjQyMjQsMzEzLjAyNTYyOSAyNTAuODkzOTY0LDMyNC4xODI1NzUgMjAzLjgzODM3MSwzMzMuMDQyOTY3IEMxNTAuNzUwNDg3LDM0My4wMzM0ODQgODUuMjc0MDY1NSwzNDEuODY3MDU1IDQ2LjQzOTMzMDksMzM1LjQ2NDI2MiBDNDYuNDQwMjYxOCwzMzUuNDYzMzMxIDU0LjM4OTI5NDUsMzQyLjA0MzkyNyA5NS4yNjgzMDU1LDM0NC42NjUzNjciLz48L3N2Zz4=&style=for-the-badge&logoColor=white&logoSize=auto",
        "https://img.shields.io/badge/kafka-231F20?logo=apache%20kafka&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/memcached-2a9791.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSI5MCAtMjAwIDMzMCAxIj48cGF0aCBkPSJNMTEwLjQ4OC0zNTUuNDk3Qzg1LjM0LTE5Ni4wNjIgOTguNDk3LTQ2LjggOTguNDk3LTQ2LjhoNzguNjNjLTcuNDgtMzkuODAyLTM0LjMyLTIyMS42NDItMTEuOTkzLTIyMi4yNCAxMS45NjYgMS45IDY2LjY0IDE1NC4yNjcgNjYuNjQgMTU0LjI2N3MxMi4wNC0xLjUgMjQuMTU1LTEuNSAyNC4xNiAxLjUgMjQuMTYgMS41IDU0LjY4LTE1Mi4zNyA2Ni42NC0xNTQuMjY3YzIyLjM0LjU5OC00LjUwNSAxODIuNDM4LTExLjk4IDIyMi4yNGg3OC42MzNzMTMuMTYyLTE0OS4yNzItMTItMzA4LjcwNmgtNzIuOGMtMTMuODU3LjE2Mi02Ni41OCA5Mi42My03Mi42NCA5Mi42M3MtNTguNzg0LTkyLjQ1Ny03Mi42NC05Mi42MnoiIGZpbGw9IndoaXRlIi8+PHBhdGggZD0iTTI0MC40MjItNjUuNGMwIDEwLjI3OC04LjMzMyAxOC42LTE4LjYxMiAxOC42cy0xOC42LTguMzMzLTE4LjYtMTguNiA4LjMzMy0xOC42MTIgMTguNi0xOC42MTIgMTguNjEyIDguMzMyIDE4LjYxMiAxOC42MTJ6IiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik0zMDguNjYtNjUuNGMwIDEwLjI3OC04LjMzMiAxOC42LTE4LjYgMTguNnMtMTguNi04LjMzMy0xOC42LTE4LjYgOC4zMjItMTguNjEyIDE4LjYwNC0xOC42MTIgMTguNjA0IDguMzMyIDE4LjYwNCAxOC42MTJ6IiBmaWxsPSJ3aGl0ZSIvPjwvc3ZnPg==&style=for-the-badge&logoColor=white&logoSize=auto",
        "https://img.shields.io/badge/protobuf-4081ec.svg?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iNTEyIiB3aWR0aD0iNTEyIiB2aWV3Qm94PSIxMCAwIDM5MCAzMDAiIGZpbGw9IndoaXRlIj48cGF0aCBkPSJtNTggODEgMzMtNDVoOTBsLTc4IDEwNWgtNDV6IiAvPjxwYXRoIGQ9Im0zMDIgMTM2aDQ3djYxbC0zNCA0NGgtODh6IiAvPjxwYXRoIGQ9Im0xOSAxMzljMC01LjQxNTEgMC4wOTY3Mi01LjQ1NCAzOS01OGwxMjMgMTYwaC04OGMtNzMuOTU1LTk1Ljc2NC03NC05NS44NzgtNzQtMTAyeiIgLz48cGF0aCBkPSJtMjI3IDM2aDg3YzcyLjggOTUuMTE4IDc1Ljk0OSA5OC42MzUgNzYgMTAzIDAuMDUxMyA0LjM2NDUtMC42MzUzOSA2LjM2MjItNDEgNTh6IiAvPjwvc3ZnPg==&style=for-the-badge&logoColor=white&logoSize=auto",
        "https://img.shields.io/badge/grafana-F46800?logo=grafana&style=for-the-badge&logoColor=white"
      ]}
      description="Built real-time execution streaming, event query, and issue management infrastructure for high-throughput automation workflows"
    />
  )
}
export function EAProjectCard( ){
  return (
    <CareerCard
      imageSrc="./ea.svg"
      companyName="Electronic Arts (EA)"
      role="Software Engineer Intern"
      team="Esports League Operations"
      date="June 2025 - September 2025"
      languages={[
        "https://img.shields.io/badge/typescript-3178C6?logo=typescript&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/c++-00599C?logo=cplusplus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/directx-71a900.svg?style=for-the-badge&logoColor=white&logoSize=auto&logo=data:image/svg%2bxml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMyAyIDEwNiA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0ibSA0Ljc0Njc3MzksNTYuMjYyNjgxIGMgLTAuMzQ5MTg5LC00LjE2NTEyIDAuMDE1OTIsLTYuMjgzNjkgMS4zNzczMjUsLTcuOTkxOTQgMC42Njg4NTgsLTAuODM5MjYgMi4wNDk1NDMsLTIuNTg1NTYgMy4wNjgxODksLTMuODgwNjUgMS4wMTg2NDYxLC0xLjI5NTA5IDMuNzMyMTE1MSwtNC42ODUyNyA2LjAyOTkzMTEsLTcuNTMzNzIgbCA0LjE3Nzg0OSwtNS4xNzkgLTUuNDYwNDQ4LC02LjgxNTM1IGMgLTMuMDAzMjQ3LC0zLjc0ODQ0IC02LjI2NDc5NTEsLTcuODAwMDEgLTcuMjQ3ODg1MSwtOS4wMDM1IC0xLjk4NDU4NCwtMi40Mjk1MSAtMi4zMTUyNTYsLTMuOTQ2MzUgLTEuOTQwNTA2LC04LjkwMTM5MDMgbCAwLjE1MTgxMywtMi4wMDczMyBoIDguMjc0NjA2MSBjIDguMjc0NjA2LDAgOC4yNzQ2MDYsMCA4Ljg2Mzc3NywwLjk1MzMgMC4zMjQwNDMsMC41MjQzMiAwLjk0MzA2NSwxLjE2ODUyIDEuMzc1NjAyLDEuNDMxNTYgMC45MTQ2MzMsMC41NTYyMiAyLjg0MDg4NiwyLjgwMjk3MDMgMi44NDA4ODYsMy4zMTM1NzAzIDAsMC4xOTIwMyAwLjg3MzMxNywxLjIyMDg2IDEuOTQwNzA0LDIuMjg2MjkgMS4wNjczODcsMS4wNjU0NCAyLjI1NTE4NywyLjM1Mzg4IDIuNjM5NTU2LDIuODYzMiAwLjY5ODg1MSwwLjkyNjA0IDAuNjk4ODUxLDAuOTI2MDQgMS41NDQ5NTMsLTAuMTMyMjkgMC40NjUzNTYsLTAuNTgyMDkgMS42ODg1NzEsLTEuODc2MjggMi43MTgyNTYsLTIuODc2IDEuMDI5Njg2LC0wLjk5OTcxIDEuODM4MDIxLC0xLjkzNTU1IDEuNzk2MzAyLC0yLjA3OTY0IC0wLjEwODAzNSwtMC4zNzMxMyAyLjAxOTk3NywtMy4wNjU3MjAzIDIuNTU3ODEzLC0zLjIzNjQyMDMgMC4yNDY4MzQsLTAuMDc4MyAwLjg5NjYzNCwtMC42NzgyIDEuNDQzOTg0LC0xLjMzMzAxIDAuOTk1MTksLTEuMTkwNTYgMC45OTUxOSwtMS4xOTA1NiA5LjA1MTgxLC0xLjE5MDU2IGggOC4wNTY2MTYgdiAxLjE3NTAxIGMgMCwwLjY0NjI2IDAuMTE5MDYsMS4yNDg2IDAuMjY0NTgsMS4zMzg1MyAwLjM4ODU0LDAuMjQwMTMgMC4zMzcxLDMuMjM5MDMwMyAtMC4wNTc4LDMuMzcwNjcwMyAtMC4yNDk5OCwwLjA4MzMgLTAuMjQxOTMsMC4zNTEzMiAwLjAzNTksMS4xOTMwNCAwLjM1ODI3LDEuMDg1NTggMC4zNTgyNywxLjA4NTU4IC03LjA5NTQ2LDEwLjM2NjQ5IGwgLTcuNDUzNzM2LDkuMjgwOSAyLjc5MjEyLDMuNTA0ODcgYyA0LjQ1NDgwNiw1LjU5MiA3LjI1NzA2Niw5LjA3NDk1IDkuNTUyMDc2LDExLjg3MjM3IDIuMTM4NjcsMi42MDY4NSAyLjEzODY3LDIuNjA2ODUgMi4wMjA1OCw0LjAzMDg3IC0wLjA3MzIsMC44ODMyMSAtMC4wMDYsMS40OTMxNSAwLjE3NjQzLDEuNjA2MDQgMC4zNjYwOSwwLjIyNjI2IDAuMzkxODEsMi45Njk4NiAwLjAyOTksMy4xOTM1MSAtMC4xNDU1MiwwLjA4OTkgLTAuMjY0NTgsMC42MzI3NCAtMC4yNjQ1OCwxLjIwNjI0IDAsMS43NTI1NSAtMTUuNzk4OTQ2LDEuNjE4MyAtMTcuNDA2MzQ2LC0wLjE0NzkxIC0wLjU5NTk2LC0wLjY1NDg1IC0xLjE5NTEwMSwtMS4xOTA2MyAtMS4zMzE0MjksLTEuMTkwNjMgLTAuMzI1MjU5LDAgLTIuNDcwNjk3LC0yLjc4NDc5IC0yLjM3MjY1OCwtMy4wNzk3MyAwLjExMzA3MiwtMC4zNDAxNiAtMS42Nzg3NTEsLTIuNDc2NTIgLTIuMDc3MTI1LC0yLjQ3NjUyIC0wLjE4OTY1OCwwIC0wLjk2Njc3MywtMC43NzYxMSAtMS43MjY5MjMsLTEuNzI0NyAtMS42MTU4NzQsLTIuMDE2NDQgLTEuMzgxNCwtMi4wMjE3NyAtMy4xMjM1MjUsMC4wNzExIC0wLjc1NzA5NSwwLjkwOTUgLTEuNTI0ODk5LDEuNjUzNjQgLTEuNzA2MjMxLDEuNjUzNjQgLTAuNDEzNjM0LDAgLTIuMDA1NzU3LDEuOTU0NjEgLTIuMDA1NzU3LDIuNDYyNDEgMCwwLjUwMTEyIC0yLjA4NTg1MiwzLjA0ODQgLTIuNjQwMjk2LDMuMjI0MzggLTAuMjQwMTI4LDAuMDc2MiAtMC43ODYwOTMsMC42MTA5OSAtMS4yMTMyNTUsMS4xODgzOSAtMC43NzY2NTgsMS4wNDk4MiAtMC43NzY2NTgsMS4wNDk4MiAtOS4xMzg4MDQsMS4wNTYwNyBsIC04LjM2MjE0NjEsMC4wMDYgeiBtIDU3LjM5ODQ5MzEsMC4wMTgxIGMgLTAuMzM2OTMsLTMuNjI1MTggMC4wMjg3LC02LjMwMzYzIDEuMDczMjksLTcuODYxODEgMS40NDIwOCwtMi4xNTExNSAxLjQ1MzI3LC0zMS42MzA3NSAwLjAxMjcsLTMzLjUxNzM3IC0xLjAzNjk3LC0xLjM1ODA4IC0xLjQwNzc3LC00LjA5MTQ3IC0xLjA4MDQsLTcuOTY0MjYwMyBsIDAuMTY4LC0xLjk4NzUyIGggMTAuMzc0MTggMTAuMzc0MTkgbCAwLjE1NzU2LDIuMDUwNTIgYyAwLjMzMTMsNC4zMTE3MzAzIDAuMDM3OSw2LjYxMjg5MDMgLTEuMDA1NjksNy44ODY0MDAzIC0xLjQ2MTcyLDEuNzgzODQgLTEuNDYwMDUsMzEuNDYwMTggMC4wMDIsMzMuNDk1MDggMS4wMzg1MSwxLjQ0NTUzIDEuMzQwNTEsMy43OTI4NyAxLjAwNzUyLDcuODMxMDIgbCAtMC4xNTgxOCwxLjkxODIzIGggLTEwLjM3NjU2IC0xMC4zNzY1NiB6IG0gMjQuODg2OTksLTAuMDY3OSBjIC0wLjMzNTY2LC00LjIxMzMzIC0wLjA2MzcsLTYuNTA2MzYgMC45MzA5OSwtNy44NTAwMSAxLjQwMzc3LC0xLjg5NjIxIDEuMzg2NDgsLTMxLjUyMDExIC0wLjAxOTUsLTMzLjQ3Nzk1IC0wLjk5MzI1LC0xLjM4MzA4IC0xLjIxMjI4LC0zLjI1NTA2IC0wLjkwNzAyLC03Ljc1MjI0MDMgbCAwLjE0ODE2LC0yLjE4MjgyIGggMTAuNDE0NjUgMTAuNDE0NjYzIHYgNC4yNjQwMyBjIDAsNC4yNjQwNDAzIDAsNC4yNjQwNDAzIC0wLjk2NTkyLDUuNTc5ODgwMyAtMS41MjA3LDIuMDcxNjEgLTEuNTIyNTcsMzEuMzc5MTggLTAuMDAyLDMzLjY2OTExIDAuOTY4MDYsMS40NTgwMSAwLjk2ODA2LDEuNDU4MDEgMC45NjgwNiw1LjU2MzEyIHYgNC4xMDUxMSBIIDk3LjU5OTc4NyA4Ny4xODUyNDcgWiIgLz48L3N2Zz4=",
        "https://img.shields.io/badge/vue.js-4FC08D?logo=vue.js&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/go-00ADD8?style=for-the-badge&logo=go&logoColor=white",
        "https://img.shields.io/badge/terraform-844FBA?logo=terraform&style=for-the-badge&logoColor=white"
      ]}
      description="Built real-time voice, moderation, and overlay infrastructure for large-scale Apex Legends tournaments"
    />
  )
}
export function AuriStorProjectCard( ){
  return (
    <CareerCard
      imageSrc="./auristor.png"
      companyName="AuriStor, Inc."
      role="Software Engineer Intern"
      date="March 2025 - May 2025"
      languages={[
        "https://img.shields.io/badge/go-00ADD8?style=for-the-badge&logo=go&logoColor=white",
        "https://img.shields.io/badge/typescript-3178C6?logo=typescript&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/prometheus-E6522C?logo=prometheus&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/grafana-F46800?logo=grafana&style=for-the-badge&logoColor=white",
        "https://img.shields.io/badge/ansible-EE0000?logo=ansible&style=for-the-badge&logoColor=white"
      ]}
      description="Developed distributed filesystem automation and observability tooling for secure AuriStorFS deployments"
    />
  )
}