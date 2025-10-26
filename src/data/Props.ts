// Menu

// Cards
export interface CardProps {
  title: string;
  description: string;
  class?: string; 
}
export interface CardTextProps {
  description: string;
  class?: string;
}
// Imagenes
export interface ImageProps {
  name: string;
  class: string;
  title: string;
}
export interface ImageFooterProps {
  name: 'instagram' | 'facebook' | 'youtube' | 'gmail';
  class: string;
  href: string;
}
// Equipo Aytue
export interface TeamMember {
  imgSrc: string;
  text: string;
  class?: string; 
}
export const directivo: TeamMember[] = [
  { imgSrc: 'liceo-aytue/equipo-directivo.jpg', text: 'Equipo directivo' }
];
export const gestion: TeamMember[] = [
  { imgSrc: 'liceo-aytue/equipo-gestion.jpg', text: 'Equipo de Gestion' },
  { imgSrc: 'liceo-aytue/equipo-gestion2.jpg', text: 'Equipo de Gestion' },
  { imgSrc: 'liceo-aytue/equipo-gestion3.jpg', text: 'Equipo de Gestion', class: '!gap-4' },
];
export const profesores: TeamMember[] = [
  { imgSrc: 'liceo-aytue/profesor.jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (2).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (3).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (4).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (5).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (6).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (7).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (8).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (9).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (10).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (11).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (12).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (13).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (14).jpg', text: 'Equipo de Profesores' },
  { imgSrc: 'liceo-aytue/profesor (15).jpg', text: 'Equipo de Profesores' },
];
export const asistentes: TeamMember[] = [
  { imgSrc: 'liceo-aytue/asistente.jpg', text: 'Equipo de Asistentes' },
  { imgSrc: 'liceo-aytue/asistente2.jpg', text: 'Equipo de Asistentes' },
  { imgSrc: 'liceo-aytue/asistente3.jpg', text: 'Equipo de Asistentes', class: '!gap-4' },
  { imgSrc: 'liceo-aytue/asistente4.jpg', text: 'Equipo de Asistentes', class: '!gap-4' },
  { imgSrc: 'liceo-aytue/asistente5.jpg', text: 'Equipo de Asistentes', class: '!gap-4' },
  { imgSrc: 'liceo-aytue/asistente6.jpg', text: 'Equipo de Asistentes', class: '!gap-4' },
];
