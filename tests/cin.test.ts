import { describe, it, expect } from 'vitest'
import { validate } from '../src/core/processBatch'
import { companyTypes, jurisdictions } from '../src/data/reference'

describe('CIN fields and historical jurisdictions', () => {
  it.each([
    ['L17110MH1973PLC019786', 'Maharashtra', null],
    ['L99999MH1863PLC000002', 'Maharashtra', null],
    ['U74999LH2021GOI011282', 'Ladakh', null],
    ['U74999KA2016OPC096171', 'Karnataka', null],
    ['U72200PN2021PTC198707', 'Maharashtra', 'Pune'],
    ['U51909TZ2021PTC036425', 'Tamil Nadu', 'Coimbatore'],
    ['U46302UT2023PTC015925', 'Uttarakhand', null],
    ['U63030UR2022PTC015051', 'Uttarakhand', null],
    ['U46497TS2024PTC186942', 'Telangana', null],
    ['U70100TG2022PTC163897', 'Telangana', null],
    ['U62099OD2023OPC044366', 'Odisha', null],
    ['U92490OR2022PTC039759', 'Odisha', null],
    ['U72900KA2020PTC123456', 'Karnataka', null],
    ['U12345KA2020PLC123456', 'Karnataka', null],
    ['U01100KA2020PTC000001', 'Karnataka', null],
    ['U12345TS1890PLC000001', 'Telangana', null],
  ] as const)('preserves every segment of %s', (cin, state, office) => {
    expect(validate(cin, 2025)).toMatchObject({
      status: 'valid',
      detection: 'CIN',
      entityType: 'company',
      listingStatus: cin[0] === 'L' ? 'Listed' : 'Unlisted',
      industryCode: cin.slice(1, 6),
      stateCode: cin.slice(6, 8),
      state,
      office,
      incorporationYear: Number(cin.slice(8, 12)),
      companyTypeCode: cin.slice(12, 15),
      companyType: companyTypes[cin.slice(12, 15)],
      registrationNumber: cin.slice(15),
      issues: [],
    })
  })
  it('looks up every supported code without conflating listing and ownership', () => {
    for (const [code, type] of Object.entries(companyTypes))
      expect(validate(`U12345KA2001${code}000000`)).toMatchObject({
        companyType: type,
        listingStatus: 'Unlisted',
      })
    for (const [code, state] of Object.entries(jurisdictions))
      expect(validate(`L00000${code}1990PLC123456`).state).toBe(state)
  })
  it.each([
    ['X17110MH1973PLC019786', 'listing'],
    ['L17A10MH1973PLC019786', 'industry'],
    ['L17110M11973PLC019786', 'state'],
    ['L17110MH19A3PLC019786', 'year'],
    ['L17110MH2099PLC019786', 'futureYear'],
    ['L17110MH1973P1C019786', 'companyType'],
    ['L17110MH1973PLC01978A', 'registration'],
    ['L17110MH1973PLC01978', 'cinLength'],
    ['U01100KA0000PTC000001', 'zeroYear'],
  ])('isolates the issue in %s', (cin, code) => {
    const result = validate(cin, 2025)
    expect(result.status).toBe('invalid')
    expect(result.issues.map((i) => i.code)).toEqual([code])
  })
  it('prioritizes errors but returns independent warnings and positions', () => {
    const result = validate('X72900XX2099XYZ12345A', 2025)
    expect(result.status).toBe('invalid')
    expect(result.issues.map((i) => [i.code, i.severity, i.startPosition])).toEqual([
      ['listing', 'error', 1],
      ['unknownState', 'warning', 7],
      ['futureYear', 'error', 9],
      ['unknownType', 'warning', 13],
      ['registration', 'error', 21],
    ])
    expect(result.issues[0]?.message).toBe('Position 1 must contain L or U. Found X.')
  })
  it('detects a strongly aligned candidate with an error in every field', () => {
    const r = validate('X72A00X119A3XY312345A')
    expect(r.detection).toBe('CIN candidate')
    expect(r.issues.map((i) => i.field)).toEqual([
      'listing',
      'industry',
      'state',
      'year',
      'companyType',
      'registration',
    ])
  })
  it('uses an injectable upper bound and a soft historical heuristic', () => {
    const current = new Date().getFullYear()
    const cin = `U01100KA${current}PLC000001`
    expect(validate(cin).status).toBe('valid')
    expect(validate(cin, current - 1).status).toBe('invalid')
    expect(validate('U01100KA0099PLC000001').status).toBe('review')
  })
  it.each(['U72900XX2020PTC123456', 'U72900KA2020XYZ123456', 'U65990RJ2020PLN069274'])(
    'keeps unfamiliar codes in %s',
    (cin) => {
      const r = validate(cin)
      expect(r).toMatchObject({
        status: 'review',
        stateCode: cin.slice(6, 8),
        companyTypeCode: cin.slice(12, 15),
      })
      expect(r.state === null || r.companyType === null).toBe(true)
      expect(r.issues[0]?.severity).toBe('warning')
    },
  )
})
