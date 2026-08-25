export const formatDateFormTrans = (date: string): string => {
    if (date.includes('-')) {
        return date;
    }
    return date.slice(0, 4) + "-" + date.slice(4, 6) + "-" + date.slice(6);
  };
  