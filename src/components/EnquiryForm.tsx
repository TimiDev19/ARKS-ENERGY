'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { enquirySchema, type Enquiry } from '@/lib/validation';
import { services } from '@/data/services';
import { ArrowUpRight } from 'lucide-react';
export function EnquiryForm({kind,service=''}:{kind:'contact'|'quote';service?:string}) {
 const [status,setStatus]=useState('');
 const schema=enquirySchema.superRefine((data,ctx)=>{
   const required=kind==='quote'?(['service','location'] as const):(['subject','type'] as const);
   for(const key of required) if(!data[key]?.trim()) ctx.addIssue({code:'custom',path:[key],message:'This field is required.'});
 });
 const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm<Enquiry>({resolver:zodResolver(schema),defaultValues:{service:services.some(s=>s.slug===service)?service:''}});
 async function submit(data:Enquiry){
   setStatus('');
   try{const res=await fetch('/api/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await res.json();if(!res.ok){setStatus(result.error||'Unable to send enquiry.');return;}setStatus('Your enquiry has been sent. Thank you for contacting Arks Energy.');reset();}catch{setStatus('Unable to send enquiry. Please try again.');}
 }
 const fields: {key:keyof Enquiry;label:string;type?:string;full?:boolean;options?:{value:string;label:string}[];area?:boolean}[]=[
  {key:'name',label:'Full name'},{key:'company',label:'Company name'},{key:'email',label:'Email',type:'email'},{key:'phone',label:'Phone',type:'tel'},
  ...(kind==='quote'?[{key:'service' as const,label:'Service category',full:true,options:services.map(s=>({value:s.slug,label:s.title}))},{key:'location' as const,label:'Project location'},{key:'budget' as const,label:'Estimated budget (optional)'}]:[{key:'subject' as const,label:'Subject'},{key:'type' as const,label:'Enquiry type',options:['General enquiry','Business partnership','Service enquiry','Other'].map(v=>({value:v,label:v}))}]),
  {key:'message',label:kind==='quote'?'Project description':'Message',full:true,area:true},
  ...(kind==='quote'?[{key:'additional' as const,label:'Additional information (optional)',full:true,area:true}]:[])
 ];
 return <form onSubmit={handleSubmit(submit)} noValidate><div className="form-grid">{fields.map(f=><div className={'field '+(f.full?'full':'')} key={f.key}>
  <label htmlFor={f.key}>{f.label}</label>
  {f.options?<select id={f.key} {...register(f.key)} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?f.key+'-error':undefined}><option value="">Select an option</option>{f.options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select>:f.area?<textarea id={f.key} {...register(f.key)} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?f.key+'-error':undefined}/>:<input id={f.key} type={f.type||'text'} {...register(f.key)} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?f.key+'-error':undefined}/>}
  {errors[f.key]&&<span className="error" id={f.key+'-error'}>{errors[f.key]?.message}</span>}
 </div>)}</div><div className="honey" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" {...register('website')}/></label></div>
 <button disabled={isSubmitting} className="action primary form-submit" type="submit">{isSubmitting?'Sending…':kind==='quote'?'Submit quote request':'Send enquiry'} <ArrowUpRight size={17}/></button>
 {status&&<p className="form-status" role="status">{status}</p>}</form>;
}
