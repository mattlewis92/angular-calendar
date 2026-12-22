import { inject, TestBed } from '@angular/core/testing';
import { expect } from 'chai';
import * as luxon from 'luxon';
import { startOfDay } from 'date-fns';
import {
  CalendarLuxonDateFormatter,
  LUXON,
  DateAdapter,
} from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/luxon';

describe('calendarLuxonDateFormatter provider', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CalendarLuxonDateFormatter,
        { provide: LUXON, useValue: luxon },
        {
          provide: DateAdapter,
          useFactory: () => adapterFactory(luxon),
        },
      ],
    });
  });

  let dateFormatter: CalendarLuxonDateFormatter;
  beforeEach(inject([CalendarLuxonDateFormatter], (_dateFormatter_) => {
    dateFormatter = _dateFormatter_;
  }));

  it('monthViewColumnHeader', () => {
    expect(
      dateFormatter.monthViewColumnHeader({
        date: new Date('2016-01-01'),
        locale: 'en',
      }),
    ).to.equal('Friday');
  });

  it('monthViewDayNumber', () => {
    expect(
      dateFormatter.monthViewDayNumber({
        date: new Date('2016-01-01'),
        locale: 'en',
      }),
    ).to.equal('1');
  });

  it('monthViewTitle', () => {
    expect(
      dateFormatter.monthViewTitle({
        date: new Date('2016-01-01'),
        locale: 'en',
      }),
    ).to.equal('January 2016');
  });

  it('weekViewColumnHeader', () => {
    expect(
      dateFormatter.weekViewColumnHeader({
        date: new Date('2016-01-01'),
        locale: 'en',
      }),
    ).to.equal('Friday');
  });

  it('weekViewColumnSubHeader', () => {
    expect(
      dateFormatter.weekViewColumnSubHeader({
        date: new Date('2016-01-01'),
        locale: 'en',
      }),
    ).to.equal('Jan 1');
  });

  it('weekViewTitle', () => {
    expect(
      dateFormatter.weekViewTitle({
        date: new Date('2016-01-04'),
        locale: 'en',
      }),
    ).to.equal('Jan 3 - Jan 9, 2016');
  });

  it('weekViewHour', () => {
    expect(
      dateFormatter.weekViewHour({
        date: startOfDay(new Date('2016-01-01')),
        locale: 'en',
      }),
    ).to.equal('12am');
  });

  it('dayViewHour', () => {
    expect(
      dateFormatter.dayViewHour({
        date: startOfDay(new Date('2016-01-01')),
        locale: 'en',
      }),
    ).to.equal('12am');
  });

  it('dayViewTitle', () => {
    expect(
      dateFormatter.dayViewTitle({
        date: new Date('2016-01-01'),
        locale: 'en',
      }),
    ).to.equal('Friday, January 1, 2016');
  });
});

describe('luxon date adapter', () => {
  const adapter = adapterFactory(luxon);
  const date = new Date('2016-01-15T12:00:00Z');

  it('adds and subtracts weeks and months', () => {
    expect(adapter.addWeeks(date, 1).toISOString()).to.equal(
      '2016-01-22T12:00:00.000Z',
    );
    expect(adapter.subWeeks(date, 1).toISOString()).to.equal(
      '2016-01-08T12:00:00.000Z',
    );
    expect(adapter.addMonths(date, 1).toISOString()).to.equal(
      '2016-02-15T12:00:00.000Z',
    );
    expect(adapter.subMonths(date, 1).toISOString()).to.equal(
      '2015-12-15T12:00:00.000Z',
    );
    expect(adapter.subDays(date, 1).toISOString()).to.equal(
      '2016-01-14T12:00:00.000Z',
    );
  });

  it('gets and sets date parts with 0 based months', () => {
    expect(adapter.getDate(date)).to.equal(15);
    expect(adapter.getYear(date)).to.equal(2016);
    expect(adapter.getISOWeek(new Date('2016-01-01T12:00:00Z'))).to.equal(53);
    expect(adapter.setDate(date, 20).getUTCDate()).to.equal(20);
    expect(adapter.setMonth(date, 5).getUTCMonth()).to.equal(5);
    expect(adapter.setYear(date, 2020).getUTCFullYear()).to.equal(2020);
  });

  it('adds smaller units and diffs dates', () => {
    expect(adapter.addDays(date, 1).toISOString()).to.equal(
      '2016-01-16T12:00:00.000Z',
    );
    expect(adapter.addHours(date, 1).toISOString()).to.equal(
      '2016-01-15T13:00:00.000Z',
    );
    expect(adapter.addMinutes(date, 30).toISOString()).to.equal(
      '2016-01-15T12:30:00.000Z',
    );
    expect(adapter.addSeconds(date, 30).toISOString()).to.equal(
      '2016-01-15T12:00:30.000Z',
    );
    expect(
      adapter.differenceInDays(new Date('2016-01-17T12:00:00Z'), date),
    ).to.equal(2);
    expect(
      adapter.differenceInMinutes(new Date('2016-01-15T13:30:00Z'), date),
    ).to.equal(90);
    expect(
      adapter.differenceInSeconds(new Date('2016-01-15T12:01:30Z'), date),
    ).to.equal(90);
  });

  it('gets start and end of periods', () => {
    expect(adapter.startOfDay(date).toISOString()).to.equal(
      '2016-01-15T00:00:00.000Z',
    );
    expect(adapter.endOfDay(date).toISOString()).to.equal(
      '2016-01-15T23:59:59.999Z',
    );
    expect(adapter.startOfMonth(date).toISOString()).to.equal(
      '2016-01-01T00:00:00.000Z',
    );
    expect(adapter.endOfMonth(date).toISOString()).to.equal(
      '2016-01-31T23:59:59.999Z',
    );
    expect(
      adapter.startOfMinute(new Date('2016-01-15T12:34:56Z')).toISOString(),
    ).to.equal('2016-01-15T12:34:00.000Z');
    // 2016-01-15 is a Friday, locale weeks start on Sunday in en-US
    expect(adapter.startOfWeek(date).toISOString()).to.equal(
      '2016-01-10T00:00:00.000Z',
    );
    expect(adapter.endOfWeek(date).toISOString()).to.equal(
      '2016-01-16T23:59:59.999Z',
    );
    expect(
      adapter.startOfWeek(date, { weekStartsOn: 1 }).toISOString(),
    ).to.equal('2016-01-11T00:00:00.000Z');
    expect(adapter.endOfWeek(date, { weekStartsOn: 1 }).toISOString()).to.equal(
      '2016-01-17T23:59:59.999Z',
    );
  });

  it('compares dates and gets time parts', () => {
    expect(adapter.isSameDay(date, new Date('2016-01-15T23:00:00Z'))).to.equal(
      true,
    );
    expect(
      adapter.isSameMonth(date, new Date('2016-01-31T23:00:00Z')),
    ).to.equal(true);
    expect(
      adapter.isSameSecond(date, new Date('2016-01-15T12:00:00.500Z')),
    ).to.equal(true);
    expect(adapter.getDay(date)).to.equal(5);
    expect(adapter.getMonth(date)).to.equal(0);
    expect(adapter.getHours(date)).to.equal(12);
    expect(adapter.getMinutes(date)).to.equal(0);
    expect(adapter.getTimezoneOffset(date)).to.equal(0);
    expect(
      adapter.max([date, new Date('2016-01-16T12:00:00Z')]).toISOString(),
    ).to.equal('2016-01-16T12:00:00.000Z');
    expect(adapter.setHours(date, 9).toISOString()).to.equal(
      '2016-01-15T09:00:00.000Z',
    );
    expect(adapter.setMinutes(date, 45).toISOString()).to.equal(
      '2016-01-15T12:45:00.000Z',
    );
    // timestamps are accepted as well as dates
    expect(adapter.addDays(date.getTime(), 1).toISOString()).to.equal(
      '2016-01-16T12:00:00.000Z',
    );
  });

  it('respects a fixed default timezone', () => {
    luxon.Settings.defaultZone = 'America/New_York';
    try {
      // midnight UTC is still the previous evening in New York
      const startOfDayInNewYork = adapter.startOfDay(
        new Date('2016-01-15T00:00:00Z'),
      );
      expect(startOfDayInNewYork.toISOString()).to.equal(
        '2016-01-14T05:00:00.000Z',
      );
      expect(adapter.getDate(new Date('2016-01-15T00:00:00Z'))).to.equal(14);
    } finally {
      luxon.Settings.defaultZone = null;
    }
  });
});
