import { WeddingConfig } from '../types/wedding';

export function getGoogleCalendarUrl(config: WeddingConfig): string {
  const startDate = new Date(config.weddingDate);
  // Default wedding duration ~6 hours
  const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000);

  const formatGoogleDate = (d: Date) => {
    return d.toISOString().replace(/-|:|\.\d\d\d/g, '');
  };

  const title = encodeURIComponent(`${config.brideName} & ${config.groomName}'s Wedding`);
  const details = encodeURIComponent(
    `We are delighted to celebrate with you at our wedding!\nCeremony: ${config.ceremonyTime} at ${config.ceremonyVenue}\nReception: ${config.receptionTime} at ${config.receptionVenue}\nDress Code: ${config.dressCode}`
  );
  const location = encodeURIComponent(`${config.ceremonyVenue}, ${config.ceremonyAddress}`);
  const dates = `${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}`;

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function downloadIcsFile(config: WeddingConfig) {
  const startDate = new Date(config.weddingDate);
  const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000);

  const formatIcsDate = (d: Date) => {
    return d.toISOString().replace(/-|:|\.\d\d\d/g, '');
  };

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EleanorAndAlexander//Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `DTSTART:${formatIcsDate(startDate)}`,
    `DTEND:${formatIcsDate(endDate)}`,
    `SUMMARY:${config.brideName} & ${config.groomName}'s Wedding`,
    `DESCRIPTION:${config.tagline}\\nCeremony: ${config.ceremonyTime}\\nDress Code: ${config.dressCode}`,
    `LOCATION:${config.ceremonyVenue}, ${config.ceremonyAddress}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `${config.brideName.split(' ')[0]}_and_${config.groomName.split(' ')[0]}_Wedding.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
