import moment from 'moment';

export const dateFormatter = (
  dateJson: string | Date | moment.Moment | null | undefined,
  format = 'YYYY-MM-DD',
): string => {
  if (!dateJson) return '-';

  const date = moment.isMoment(dateJson) ? dateJson : moment(dateJson);
  return date.isValid() ? date.format(format) : '-';
};

export default dateFormatter;
