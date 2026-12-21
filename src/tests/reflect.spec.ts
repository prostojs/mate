import { describe, it, expect } from 'vitest'
import 'reflect-metadata'
import { Reflect as _reflect } from '../reflect'
import { ReflectTestClass } from './reflect.artifacts'

describe('Reflect', () => {
    it('must not replace original reflect-metadata functions', () => {
        expect(Reflect.metadata === _reflect.metadata).toBeFalsy()
        expect(Reflect.getOwnMetadata === _reflect.getOwnMetadata).toBeFalsy()
        expect(Reflect.defineMetadata === _reflect.defineMetadata).toBeFalsy()
    })

    it('must set class metadata similar way as reflect-metadata', () => {
        const m1 = Reflect.getOwnMetadata('class-key', ReflectTestClass)
        const m2 = _reflect.getOwnMetadata('class-key', ReflectTestClass)
        expect(m1).toEqual(m2)
    })

    it('must set class constructor metadata similar way as reflect-metadata', () => {
        const m1 = Reflect.getOwnMetadata('prop-a', ReflectTestClass)
        const m2 = _reflect.getOwnMetadata('prop-a', ReflectTestClass)
        expect(m1).toEqual(m2)
        const m3 = Reflect.getOwnMetadata('prop-b', ReflectTestClass)
        const m4 = _reflect.getOwnMetadata('prop-b', ReflectTestClass)
        expect(m3).toEqual(m4)
    })

    it('must set method metadata similar way as reflect-metadata', () => {
        const m1 = Reflect.getOwnMetadata(
            'method-key',
            ReflectTestClass.prototype,
            'method',
        )
        const m2 = _reflect.getOwnMetadata(
            'method-key',
            ReflectTestClass.prototype,
            'method',
        )
        expect(m1).toEqual(m2)
    })

    it('must set method params metadata similar way as reflect-metadata', () => {
        const m1 = Reflect.getOwnMetadata(
            'prop-a',
            ReflectTestClass.prototype,
            'method',
        )
        const m2 = _reflect.getOwnMetadata(
            'prop-a',
            ReflectTestClass.prototype,
            'method',
        )
        expect(m1).toEqual(m2)
        const m3 = Reflect.getOwnMetadata(
            'prop-b',
            ReflectTestClass.prototype,
            'method',
        )
        const m4 = _reflect.getOwnMetadata(
            'prop-b',
            ReflectTestClass.prototype,
            'method',
        )
        expect(m3).toEqual(m4)
    })

    it('must keep members named like Object.prototype members apart', () => {
        class A {}
        class B {}
        for (const name of [
            'toString',
            'valueOf',
            'constructor',
            '__proto__',
        ]) {
            _reflect.defineMetadata('k', `A.${name}`, A.prototype, name)
            expect(_reflect.getOwnMetadata('k', A.prototype, name)).toBe(
                `A.${name}`,
            )
            expect(
                _reflect.getOwnMetadata('k', B.prototype, name),
            ).toBeUndefined()
        }
        expect(_reflect.getOwnMetadata('toString', A)).toBeUndefined()
        expect('k' in Object.prototype.toString).toBe(false)
        expect('k' in Object.prototype).toBe(false)
    })
})
