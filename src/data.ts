import type { LucideIcon } from 'lucide-react';
import { Stethoscope, Siren, Users, BedDouble, Baby, HeartPulse, Scissors, Microscope, ScanLine, Pill, Smile, Activity, HandHeart } from 'lucide-react';
export const hospital = { name: 'Madume Hospital', slogan: 'Your Health. Our Priority.', socialLinks: [] as {label:string;url:string}[], telephone: '', email: '', address: '', hours: '', visitingHours: '', emergencyTelephone: '', siteUrl: 'https://madume-hospital.pages.dev', servicesConfirmed: false };
export const emergencyNotice = 'For medical emergencies, contact your local emergency services or attend the nearest appropriate emergency facility. This website is not monitored as an emergency communication channel.';
export const privacyWarning = 'For your privacy, please do not include medical records, diagnoses, prescriptions, test results or other confidential health information in this general enquiry form.';
export type Service = {slug:string; name:string; category:string; icon:LucideIcon; description:string; items:string[]; confirmed:boolean};
const serviceRows: [string,string,string,LucideIcon,string,string[]][] = [
['general-medicine','General medical services','Everyday care',Stethoscope,'A proposed starting point for everyday health needs and ongoing wellbeing.',['General medical consultations','Health assessments','Diagnosis and treatment','General health advice','Preventative healthcare','Chronic disease management']],
['emergency-casualty','Emergency & casualty','Acute care',Siren,'A proposed category for urgent assessment and emergency referrals. Availability is unconfirmed.',['Emergency medical assessment','Initial emergency stabilisation','Urgent medical attention','Emergency referrals']],
['outpatient','Outpatient services','Everyday care',Users,'A proposed pathway for consultations and follow-up visits.',['General outpatient consultations','Follow-up consultations','Routine medical assessments','Minor medical procedures, where authorised']],
['inpatient','Inpatient services','Acute care',BedDouble,'A proposed category for hospital-based treatment and nursing support.',['General inpatient care','Patient monitoring','Medical treatment','Nursing care','Discharge planning']],
['maternity','Maternity & obstetrics','Family health',Baby,'A proposed category supporting women through pregnancy and early parenthood.',['Antenatal consultations','Maternity care','Labour and delivery','Postnatal care','Maternal health education']],
['paediatrics','Paediatrics','Family health',HeartPulse,'A proposed category dedicated to the health and wellbeing of children.',['Child health consultations','Infant health assessments','Childhood illness management','Growth monitoring','Child wellness education']],
['surgery','Surgical services','Specialist care',Scissors,'A proposed category for surgical assessment and recovery support.',['General surgical consultations','Surgical assessments','Minor surgical procedures','Pre-operative assessments','Post-operative care']],
['laboratory','Laboratory & diagnostics','Diagnostics',Microscope,'A proposed category for clinical investigations and diagnostic testing.',['Blood tests','Laboratory investigations','Routine diagnostic tests','Medical test reporting']],
['radiology','Radiology & imaging','Diagnostics',ScanLine,'A proposed category for medical imaging and imaging referrals.',['X-ray services','Ultrasound','Diagnostic imaging','Medical imaging referrals']],
['pharmacy','Pharmacy services','Everyday care',Pill,'A proposed category for authorised medication support and counselling.',['Prescribed medication services','Medication counselling','Medicine-related patient education']],
['dental','Dental services','Specialist care',Smile,'A proposed category for oral health consultations and preventative care.',['Dental consultations','Oral health assessments','Preventative dental care','General dental treatment']],
['physiotherapy','Physiotherapy & rehabilitation','Specialist care',Activity,'A proposed category supporting movement, recovery and independence.',['Physical rehabilitation','Mobility support','Recovery programmes','Therapeutic exercise']],
['specialists','Specialist consultations','Specialist care',HandHeart,'Proposed specialist areas, subject to verified professionals and facilities.',['Internal Medicine','Cardiology','Orthopaedics','Gynaecology','Dermatology','Ophthalmology','ENT','Neurology']]
];
export const services:Service[] = serviceRows.map(([slug,name,category,icon,description,items])=>({slug,name,category,icon,description,items,confirmed:false}));
export const departments = services.filter(s=>s.slug!=='specialists').map(s=>({...s,name:({ 'general-medicine':'General Medicine', 'emergency-casualty':'Emergency & Casualty', outpatient:'Outpatient Department', inpatient:'Inpatient Department', maternity:'Maternity', paediatrics:'Paediatrics', surgery:'Surgery', laboratory:'Laboratory', radiology:'Radiology', pharmacy:'Pharmacy', dental:'Dental Department', physiotherapy:'Physiotherapy' } as Record<string,string>)[s.slug]}));
export const teamRoles = ['Medical Doctors','Specialist Doctors','Nurses','Midwives','Pharmacists','Laboratory Professionals','Radiographers','Physiotherapists','Hospital Management'];
export const values = ['Compassion','Integrity','Professionalism','Respect','Patient Safety','Accountability','Excellence','Innovation'];
export const faqs = [
['Where is Madume Hospital located?','The hospital’s verified physical address has not yet been supplied. The location and map will be added once confirmed.'],
['How do I contact the hospital?','Verified telephone and email details are awaiting confirmation. Please check the Contact page for the current information status.'],
['What medical services are available?','The service directory contains proposed categories for review. No clinical service is confirmed as available on this website.'],
['How can I enquire about an appointment?','Once verified contact details are published, contact the hospital directly to ask about consultations. This website does not book or process appointments.'],
['What should I bring when visiting the hospital?','Ask the hospital to confirm its requirements before you travel. You may wish to prepare identification, relevant referral documents and a current medication list to discuss privately with your clinician. Do not submit these through this website.'],
['What are the hospital visiting hours?','Visiting hours and visitor policies are awaiting confirmation. Please verify arrangements directly before visiting.'],
['Does the hospital provide maternity services?','Maternity is a proposed directory category. Availability, qualified staff and facilities have not been confirmed.'],
['Does the hospital have laboratory facilities?','Laboratory services and equipment availability have not been verified. The directory is an editable proposal.'],
['How do I obtain information about medical fees?','No fees or payment arrangements have been supplied. Request verified information directly from the hospital when its contact details become available.'],
['How can I obtain patient information?','This website cannot access patient records or disclose patient information. Use the hospital’s verified, authorised channels for any private enquiry.']
];
export const galleryItems = [
{src:'interior',category:'Hospital Interior',title:'A welcoming healthcare environment',alt:'Bright healthcare corridor with seating'},
{src:'consultation',category:'Patient Care',title:'A conversation that starts with listening',alt:'Healthcare professional using a mobile phone'},
{src:'team',category:'Healthcare Professionals',title:'People at the heart of healthcare',alt:'Healthcare professional in a clinical setting'},
{src:'care',category:'Consultation Rooms',title:'Space for a thoughtful consultation',alt:'Representative healthcare scene'},
{src:'diagnostics',category:'Medical Facilities',title:'A closer look at healthcare',alt:'Representative medical setting'},
{src:'wellness',category:'Community Health Activities',title:'A commitment to wellbeing',alt:'Person practising mindful movement outdoors'}
];
export const galleryCategories = ['All images','Hospital Exterior','Hospital Interior','Medical Departments','Consultation Rooms','Healthcare Professionals','Medical Facilities','Patient Care','Community Health Activities'];
export const articles = [
{slug:'a-new-chapter',category:'Hospital Announcements',title:'A new chapter in compassionate care',image:'interior',intro:'A space for future verified hospital updates and community announcements.'},
{slug:'everyday-wellbeing',category:'Preventative Healthcare',title:'Making room for everyday wellbeing',image:'wellness',intro:'A proposed topic for a future article reviewed by a qualified healthcare professional.'},
{slug:'care-for-families',category:'Family Health',title:'Supporting health at every stage of life',image:'consultation',intro:'A proposed family health feature. Reviewed educational content will be added here.'},
{slug:'maternal-health',category:'Maternal Health',title:'Supporting the journey to parenthood',image:'care',intro:'A reserved space for medically reviewed maternal health education.'},
{slug:'child-health',category:'Child Health',title:'Growing a healthier future',image:'team',intro:'A reserved space for medically reviewed child health education.'},
{slug:'community-health',category:'Community Health',title:'Wellness starts with community',image:'wellness',intro:'A space for confirmed community initiatives and medical awareness campaigns.'}
];
export const pageMeta: Record<string,{title:string;description:string}> = {
'/':{title:'Your Health. Our Priority.',description:'Explore Madume Hospital’s vision for compassionate care, proposed medical services and patient information. Details await confirmation.'},
'/about':{title:'About Us',description:'Discover Madume Hospital’s proposed mission, vision, values and commitment to healthier communities.'},
'/services':{title:'Medical Services',description:'Explore proposed medical service categories. Availability is awaiting hospital confirmation.'},
'/departments':{title:'Medical Departments',description:'Browse Madume Hospital’s proposed department directory and information awaiting confirmation.'},
'/team':{title:'Our Medical Team',description:'Professional profile spaces awaiting verified Madume Hospital staff information.'},
'/facilities':{title:'Hospital Facilities',description:'Facility information awaiting confirmation and illustrative healthcare photography.'},
'/patients':{title:'Patient Information',description:'General visit preparation prompts, patient principles and hospital information status.'},
'/faq':{title:'Frequently Asked Questions',description:'Answers about the website, contact information status, and proposed hospital services.'},
'/gallery':{title:'Hospital Gallery',description:'Representative healthcare imagery, clearly labelled as illustrative photographs.'},
'/news':{title:'News & Health',description:'Sample article topics for future hospital updates and medically reviewed health education.'},
'/contact':{title:'Contact Us',description:'Find the status of hospital contact details and prepare a general, non-confidential email enquiry.'},
'/privacy':{title:'Privacy Policy',description:'How this front-end website handles general enquiries, cookies, hosting and privacy.'},
'/disclaimer':{title:'Healthcare Disclaimer',description:'Information about this website’s limitations, proposed services and emergency communication.'}
};
