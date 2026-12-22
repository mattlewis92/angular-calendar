import { InjectionToken, Injectable, inject } from '@angular/core';
import {
  CalendarDateFormatterInterface,
  DateFormatterParams,
} from '../calendar-date-formatter/calendar-date-formatter.interface';
import { getWeekViewPeriod } from '../util/util';
import { DateAdapter } from '../../../date-adapters/date-adapter';

export const LUXON: InjectionToken<any> = new InjectionToken('Luxon');

/**
 * This will use <a href="https://moment.github.io/luxon/" target="_blank">luxon</a> to do all date formatting. To use this class:
 *
 * ```typescript
 * import { CalendarDateFormatter, CalendarLuxonDateFormatter, LUXON } from 'angular-calendar';
 * import * as luxon from 'luxon';
 *
 * // in your component
 * providers: [{
 *   provide: LUXON, useValue: luxon
 * }, {
 *   provide: CalendarDateFormatter, useClass: CalendarLuxonDateFormatter
 * }]
 *
 * ```
 *
 * To format dates in a fixed timezone, set luxon's default zone before the
 * calendar renders, e.g. `luxon.Settings.defaultZone = 'Europe/London'`.
 */
@Injectable()
export class CalendarLuxonDateFormatter
  implements CalendarDateFormatterInterface
{
  protected luxon = inject(LUXON);

  protected dateAdapter = inject(DateAdapter);

  protected format(date: Date, locale: string, format: string): string {
    const dateTime = this.luxon.DateTime.fromJSDate(date);
    return (locale ? dateTime.setLocale(locale) : dateTime).toFormat(format);
  }

  /**
   * The month view header week day labels
   */
  public monthViewColumnHeader({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'cccc');
  }

  /**
   * The month view cell day number
   */
  public monthViewDayNumber({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'd');
  }

  /**
   * The month view title
   */
  public monthViewTitle({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'LLLL yyyy');
  }

  /**
   * The week view header week day labels
   */
  public weekViewColumnHeader({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'cccc');
  }

  /**
   * The week view sub header day and month labels
   */
  public weekViewColumnSubHeader({
    date,
    locale,
  }: DateFormatterParams): string {
    return this.format(date, locale, 'LLL d');
  }

  /**
   * The week view title
   */
  public weekViewTitle({
    date,
    locale,
    weekStartsOn,
    excludeDays,
    daysInWeek,
  }: DateFormatterParams): string {
    const { viewStart, viewEnd } = getWeekViewPeriod(
      this.dateAdapter,
      date,
      weekStartsOn,
      excludeDays,
      daysInWeek,
    );
    const format = (dateToFormat: Date, showYear: boolean) =>
      this.format(dateToFormat, locale, 'LLL d' + (showYear ? ', yyyy' : ''));
    return `${format(
      viewStart,
      viewStart.getUTCFullYear() !== viewEnd.getUTCFullYear(),
    )} - ${format(viewEnd, true)}`;
  }

  /**
   * The time formatting down the left hand side of the week view
   */
  public weekViewHour({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'ha').toLowerCase();
  }

  /**
   * The time formatting down the left hand side of the day view
   */
  public dayViewHour({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'ha').toLowerCase();
  }

  /**
   * The day view title
   */
  public dayViewTitle({ date, locale }: DateFormatterParams): string {
    return this.format(date, locale, 'cccc, LLLL d, yyyy');
  }
}
