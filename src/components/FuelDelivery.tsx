'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { Truck, Droplets, Fuel, Flame, Cylinder, ArrowUpRight, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

type Field = {
 label:string;
 placeholder?:string;
 type?:'text'|'number'|'date';
 options?:readonly string[];
};

const deliveryTypes = [
 {
  id:'fleet', label:'Fuel my fleet', icon:Truck, title:'Fuel my fleet',
  description:'Arrange fuel for vehicles at your business location.',
  fields:[
   {label:'Fuel type',placeholder:'Select fuel type',options:['Diesel','Petrol']},
   {label:'Number of vehicles',placeholder:'e.g. 10',type:'number'},
   {label:'Delivery location',placeholder:'Enter site address'},
   {label:'Preferred date',type:'date'},
  ],
 },
 {
  id:'diesel', label:'Bulk diesel', icon:Droplets, title:'Bulk diesel delivery',
  description:'Outline your diesel requirements for a commercial or industrial site.',
  fields:[
   {label:'Quantity (litres)',placeholder:'e.g. 5,000',type:'number'},
   {label:'Delivery location',placeholder:'Enter site address'},
   {label:'Site type',placeholder:'Select site type',options:['Commercial','Industrial','Construction','Other']},
   {label:'Preferred date',type:'date'},
  ],
 },
 {
  id:'petrol', label:'Petrol', icon:Fuel, title:'Petrol delivery',
  description:'Specify the petrol volume and location for your supply enquiry.',
  fields:[
   {label:'Quantity (litres)',placeholder:'e.g. 1,000',type:'number'},
   {label:'Delivery location',placeholder:'Enter site address'},
   {label:'Business name',placeholder:'Enter business name'},
   {label:'Preferred date',type:'date'},
  ],
 },
 {
  id:'kerosene', label:'Kerosene', icon:Flame, title:'Kerosene supply',
  description:'Share the quantity and delivery details for your kerosene enquiry.',
  fields:[
   {label:'Quantity (litres)',placeholder:'e.g. 500',type:'number'},
   {label:'Delivery location',placeholder:'Enter site address'},
   {label:'Business name',placeholder:'Enter business name'},
   {label:'Preferred date',type:'date'},
  ],
 },
 {
  id:'lpg', label:'LPG', icon:Cylinder, title:'LPG supply',
  description:'Outline your LPG requirements and delivery location.',
  fields:[
   {label:'Quantity (kg)',placeholder:'e.g. 100',type:'number'},
   {label:'Delivery location',placeholder:'Enter site address'},
   {label:'Business name',placeholder:'Enter business name'},
   {label:'Preferred date',type:'date'},
  ],
 },
] as const;

export function FuelDelivery() {
 const [active,setActive]=useState(0);
 const tabs=useRef<(HTMLButtonElement|null)[]>([]);
 const id=useId();
 const reduced=useReducedMotion();
 const item=deliveryTypes[active];
 function onKey(event:KeyboardEvent<HTMLButtonElement>,index:number) {
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  const next=event.key==='Home'?0:event.key==='End'?deliveryTypes.length-1:
   (index+(event.key==='ArrowRight'?1:-1)+deliveryTypes.length)%deliveryTypes.length;
  setActive(next);
  tabs.current[next]?.focus();
 }
 return <section id="fuel-delivery" className="section fuel-delivery">
  <div className="container">
   <div className="fuel-heading">
    <div className="fuel-kicker"><span/> Fuel delivery</div>
    <h2>Fuel for your operation.</h2>
    <p>Explore delivery options for your fleet, business or site.</p>
   </div>
   <div className="fuel-card">
    <div className="fuel-tabs" role="tablist" aria-label="Fuel delivery options">
     {deliveryTypes.map(({label,icon:Icon,id:tabId},index)=><button key={tabId} type="button" role="tab"
      id={id+'-tab-'+index} aria-selected={index===active} aria-controls={id+'-panel'}
      tabIndex={index===active?0:-1} ref={el=>{tabs.current[index]=el;}}
      onClick={()=>setActive(index)} onKeyDown={event=>onKey(event,index)}>
      <Icon size={18} strokeWidth={1.7}/>{label}
     </button>)}
    </div>
    <div className="fuel-card-body" role="tabpanel" id={id+'-panel'} aria-labelledby={id+'-tab-'+active} tabIndex={0}>
     <div className="fuel-visual">
      <Image src="/images/arks-tanker-fleet.webp" alt="Arks Energy branded fuel tankers" fill sizes="(max-width: 850px) 100vw, 45vw"/>
      <div className="fuel-visual-shade"/>
      <div className="fuel-visual-copy">
       <span className="fuel-location"><MapPin size={14}/> Arks Energy · Nigeria</span>
       <motion.div key={item.id} initial={{opacity:reduced?1:.7,y:reduced?0:6}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.25}}>
        <h3>{item.title}</h3><p>{item.description}</p>
       </motion.div>
      </div>
     </div>
     <div className="fuel-form-preview">
      <div className="fuel-preview-label"><span/> Delivery details</div>
      <h3>Configure your request</h3>
      <p>Preview the details needed for this delivery.</p>
      <div className="fuel-fields" key={item.id}>
       {(item.fields as readonly Field[]).map((field,index)=><label key={field.label} htmlFor={id+'-field-'+index}>
        <span>{field.label}</span>
        {field.options?<select id={id+'-field-'+index} defaultValue="">
         <option value="" disabled>{field.placeholder}</option>
         {field.options.map(option=><option key={option}>{option}</option>)}
        </select>:<input id={id+'-field-'+index} type={field.type||'text'} min={field.type==='number'?1:undefined} placeholder={field.placeholder}/>}
       </label>)}
      </div>
      <div className="fuel-preview-action">
       <button type="button" disabled>Request delivery <ArrowUpRight size={17}/></button>
       <span>UI preview · ordering is not enabled</span>
      </div>
     </div>
    </div>
   </div>
  </div>
 </section>;
}
