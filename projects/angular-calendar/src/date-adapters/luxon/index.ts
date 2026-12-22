import { DateAdapter } from '../date-adapter';

/**
 * Create a date adapter backed by luxon. Pass the luxon module:
 *
 * ```typescript
 * import * as luxon from 'luxon';
 * import { adapterFactory } from 'angular-calendar/date-adapters/luxon';
 *
 * provideCalendar({
 *   provide: DateAdapter,
 *   useFactory: () => adapterFactory(luxon),
 * })
 * ```
 *
 * To display the calendar in a fixed timezone, set luxon's default zone
 * before the calendar renders, e.g. `luxon.Settings.defaultZone = 'Europe/London'`.
 * Every adapter method then operates in that zone, so the calendar can be
 * shown in a different timezone than the user's browser without moment.
 *
 * Note: this implements the full adapter here rather than delegating to
 * `calendar-utils/date-adapters/luxon`, as that subpath is not currently
 * listed in calendar-utils' package exports and cannot be imported.
 */
export function adapterFactory(luxon): DateAdapter {
  function coerceDateTime(date: Date | number) {
    return typeof date === 'number'
      ? luxon.DateTime.fromMillis(date)
      : luxon.DateTime.fromJSDate(date);
  }

  function startOfWeek(
    date: Date | number,
    options?: { weekStartsOn?: number },
  ): Date {
    const dateTime = coerceDateTime(date);
    if (options?.weekStartsOn === undefined) {
      return dateTime.startOf('week', { useLocaleWeeks: true }).toJSDate();
    }
    // luxon weekdays are 1 (Monday) to 7 (Sunday), weekStartsOn is
    // 0 (Sunday) to 6 (Saturday)
    const currentDay = dateTime.weekday % 7;
    const diff = (currentDay - options.weekStartsOn + 7) % 7;
    return dateTime.startOf('day').minus({ days: diff }).toJSDate();
  }

  return {
    addDays(date: Date | number, amount: number): Date {
      return coerceDateTime(date).plus({ days: amount }).toJSDate();
    },

    addWeeks(date: Date | number, amount: number): Date {
      return coerceDateTime(date).plus({ weeks: amount }).toJSDate();
    },

    addMonths(date: Date | number, amount: number): Date {
      return coerceDateTime(date).plus({ months: amount }).toJSDate();
    },

    addHours(date: Date | number, amount: number): Date {
      return coerceDateTime(date).plus({ hours: amount }).toJSDate();
    },

    addMinutes(date: Date | number, amount: number): Date {
      return coerceDateTime(date).plus({ minutes: amount }).toJSDate();
    },

    addSeconds(date: Date | number, amount: number): Date {
      return coerceDateTime(date).plus({ seconds: amount }).toJSDate();
    },

    subDays(date: Date | number, amount: number): Date {
      return coerceDateTime(date).minus({ days: amount }).toJSDate();
    },

    subWeeks(date: Date | number, amount: number): Date {
      return coerceDateTime(date).minus({ weeks: amount }).toJSDate();
    },

    subMonths(date: Date | number, amount: number): Date {
      return coerceDateTime(date).minus({ months: amount }).toJSDate();
    },

    differenceInDays(
      dateLeft: Date | number,
      dateRight: Date | number,
    ): number {
      return Math.trunc(
        coerceDateTime(dateLeft).diff(coerceDateTime(dateRight)).as('days'),
      );
    },

    differenceInMinutes(
      dateLeft: Date | number,
      dateRight: Date | number,
    ): number {
      return Math.trunc(
        coerceDateTime(dateLeft).diff(coerceDateTime(dateRight)).as('minutes'),
      );
    },

    differenceInSeconds(
      dateLeft: Date | number,
      dateRight: Date | number,
    ): number {
      return Math.trunc(
        coerceDateTime(dateLeft).diff(coerceDateTime(dateRight)).as('seconds'),
      );
    },

    endOfDay(date: Date | number): Date {
      return coerceDateTime(date).endOf('day').toJSDate();
    },

    endOfMonth(date: Date | number): Date {
      return coerceDateTime(date).endOf('month').toJSDate();
    },

    endOfWeek(date: Date | number, options?: { weekStartsOn?: number }): Date {
      if (options?.weekStartsOn === undefined) {
        return coerceDateTime(date)
          .endOf('week', { useLocaleWeeks: true })
          .toJSDate();
      }
      return coerceDateTime(startOfWeek(date, options))
        .plus({ days: 6 })
        .endOf('day')
        .toJSDate();
    },

    getDay(date: Date | number): number {
      // luxon uses ISO 8601 weekday numbers, 1 is Monday and 7 is Sunday
      return coerceDateTime(date).weekday % 7;
    },

    getDate(date: Date | number): number {
      return coerceDateTime(date).day;
    },

    getMonth(date: Date | number): number {
      // luxon months are 1 based, the adapter interface uses 0 based months
      return coerceDateTime(date).month - 1;
    },

    getYear(date: Date | number): number {
      return coerceDateTime(date).year;
    },

    getHours(date: Date | number): number {
      return coerceDateTime(date).hour;
    },

    getMinutes(date: Date | number): number {
      return coerceDateTime(date).minute;
    },

    getISOWeek(date: Date | number): number {
      return coerceDateTime(date).weekNumber;
    },

    getTimezoneOffset(date: Date | number): number {
      return coerceDateTime(date).offset * -1;
    },

    isSameDay(dateLeft: Date | number, dateRight: Date | number): boolean {
      return coerceDateTime(dateLeft).hasSame(coerceDateTime(dateRight), 'day');
    },

    isSameMonth(dateLeft: Date | number, dateRight: Date | number): boolean {
      return coerceDateTime(dateLeft).hasSame(
        coerceDateTime(dateRight),
        'month',
      );
    },

    isSameSecond(dateLeft: Date | number, dateRight: Date | number): boolean {
      return coerceDateTime(dateLeft).hasSame(
        coerceDateTime(dateRight),
        'second',
      );
    },

    max(dates: (Date | number)[]): Date {
      return luxon.DateTime.max(
        ...dates.map((date) => coerceDateTime(date)),
      ).toJSDate();
    },

    setDate(date: Date | number, dayOfMonth: number): Date {
      return coerceDateTime(date).set({ day: dayOfMonth }).toJSDate();
    },

    setMonth(date: Date | number, month: number): Date {
      return coerceDateTime(date)
        .set({ month: month + 1 })
        .toJSDate();
    },

    setYear(date: Date | number, year: number): Date {
      return coerceDateTime(date).set({ year }).toJSDate();
    },

    setHours(date: Date | number, hours: number): Date {
      return coerceDateTime(date).set({ hour: hours }).toJSDate();
    },

    setMinutes(date: Date | number, minutes: number): Date {
      return coerceDateTime(date).set({ minute: minutes }).toJSDate();
    },

    startOfDay(date: Date | number): Date {
      return coerceDateTime(date).startOf('day').toJSDate();
    },

    startOfMinute(date: Date | number): Date {
      return coerceDateTime(date).startOf('minute').toJSDate();
    },

    startOfMonth(date: Date | number): Date {
      return coerceDateTime(date).startOf('month').toJSDate();
    },

    startOfWeek,
  };
}
