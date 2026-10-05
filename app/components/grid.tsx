import { useEffect, useState } from "react";
import LabelItem from "./label-item";
import { PhysicsProjectCard, MaterialProjectCard, GustGridProjectCard, GustGridVulkanProjectCard, RindProjectCard, NeuroPBRProjectCard } from "./project-cards";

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
        <div className="dark:outline-1 dark:outline dark:outline-slate-800">
            <LabelItem label={"Projects"} />
            <div className="flex justify-center ml-5 mr-5">
                {projects}
            </div>
           
        </div>
       
    );
}
