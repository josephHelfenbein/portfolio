import { useEffect, useState } from "react";
import LabelItem from "./label-item";
import { TravelAmuletProjectCard, GameRecommendCard, PhysicsProjectCard, HorrorGameProjectCard, FightingGameProjectCard, ScienceProjectCard, MaterialProjectCard, MendPathProjectCard, PrototypeGameCard, SpiritBoxGameCard, HelpSignalProjectCard, CerebrixProjectCard, ChamaProjectCard, PairGridProjectCard, PatSafeProjectCard, GuardianAngelProjectCard, BlazeGuardProjectCard, COFAProjectCard, FocuraProjectCard, RecapGridProjectCard, GustGridProjectCard, GustGridVulkanProjectCard, ZenAgentCard, RezonProjectCard, AuraProjectCard, RindProjectCard, NeuroPBRProjectCard } from "./project-cards";
import { motion } from "motion/react";
// const areaProjects = [
//     (<div className="grid sm:grid-cols-2 max-w-7xl gap-1 mb-16">
//         <GustGridVulkanProjectCard />
//         <GustGridProjectCard />
//         <MaterialProjectCard />
//         <PhysicsProjectCard />
//     </div>),
//     (<div className="grid sm:grid-cols-2 max-w-7xl gap-1 mb-16">
//         <RecapGridProjectCard />
//         <PairGridProjectCard />
//         <TravelAmuletProjectCard />
//     </div>),
//     (<div className="grid sm:grid-cols-2 max-w-7xl gap-1 mb-16">
//         <HorrorGameProjectCard />
//         <PrototypeGameCard />
//         <SpiritBoxGameCard />
//         <FightingGameProjectCard />
//     </div>),
//     (<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1 mb-16">
//         <COFAProjectCard />
//         <FocuraProjectCard />
//         <RezonProjectCard />
//         <ZenAgentCard />
//         <GuardianAngelProjectCard />
//         <MendPathProjectCard />
//         <AuraProjectCard />
//         <CerebrixProjectCard />
//         <ChamaProjectCard />
//         <BlazeGuardProjectCard />
//         <PatSafeProjectCard />
//         <HelpSignalProjectCard />
//         <GameRecommendCard />
//     </div>)
// ];

const projects = (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1 mb-16">
        <RindProjectCard />
        <NeuroPBRProjectCard />
        <GustGridVulkanProjectCard />
        <GustGridProjectCard />
        <MaterialProjectCard />
        <PhysicsProjectCard />
    </div>
);

export default function GridComponent(){
    return(
        <div>
            <LabelItem label={"Projects"} />
            <div className="flex justify-center ml-5 mr-5">
                {projects}
            </div>
           
        </div>
       
    );
}
