import { format, differenceInDays } from 'date-fns';

export const formatDate = (date: Date | string | number) => {
    return format(new Date(date), 'dd MMM yyyy');
};

export const getDaysDifference = (from: Date, to: Date) => {
    return differenceInDays(to, from);
};

export const parseDate = (dateString: string) => {
    return new Date(dateString);
};
