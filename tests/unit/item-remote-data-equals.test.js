import { describe, it, expect } from 'vitest';
import { deepEqual } from '../../src/utils.js';
import { Item } from '../../src/Item.js';

describe('deepEqual', () => {
    it('compares nested objects and arrays', () => {
        expect(deepEqual({ a: 1, b: [2, 3] }, { a: 1, b: [2, 3] })).toBe(true);
        expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
        expect(deepEqual([1, { x: 2 }], [1, { x: 2 }])).toBe(true);
    });
});

describe('Item._remoteDataEquals()', () => {
    it('treats unloaded items as changed', () => {
        const item = new Item({ type: 'posts', dontload: true });
        expect(item._remoteDataEquals({
            id: '1',
            type: 'posts',
            attributes: { title: 'Hello' },
            relationships: {},
        })).toBe(false);
    });

    it('detects unchanged loaded data', () => {
        const item = new Item({ type: 'posts', dontload: true });
        item.loadFromData({
            id: '1',
            type: 'posts',
            attributes: { title: 'Hello' },
        });

        expect(item._remoteDataEquals({
            id: '1',
            type: 'posts',
            attributes: { title: 'Hello' },
            relationships: {},
        })).toBe(true);
    });

    it('detects attribute changes', () => {
        const item = new Item({ type: 'posts', dontload: true });
        item.loadFromData({
            id: '1',
            type: 'posts',
            attributes: { title: 'Hello' },
        });

        expect(item._remoteDataEquals({
            id: '1',
            type: 'posts',
            attributes: { title: 'Updated' },
            relationships: {},
        })).toBe(false);
    });

    it('compares hydrated relationship objects', () => {
        const item = new Item({ type: 'posts', dontload: true });
        item.loadFromData({
            id: '1',
            type: 'posts',
            attributes: { title: 'Hello' },
            relationships: {
                author: {
                    id: '10',
                    type: 'users',
                    attributes: { name: 'Alice' },
                },
            },
        });

        expect(item._remoteDataEquals({
            id: '1',
            type: 'posts',
            attributes: { title: 'Hello' },
            relationships: {
                author: {
                    id: '10',
                    type: 'users',
                    attributes: { name: 'Alice' },
                },
            },
        })).toBe(true);
    });

    it('compares a relationship that points back at an ancestor', () => {
        const item = new Item({ type: 'orders', dontload: true });
        item.loadFromData({
            id: '9',
            type: 'orders',
            attributes: { state: 'STOCK_CHECK' },
            relationships: {
                company_id: {
                    id: '1',
                    type: 'companies',
                    attributes: { name: 'A' },
                    relationships: {
                        warehouse_id: {
                            id: '2',
                            type: 'warehouses',
                            attributes: { name: 'W' },
                        },
                    },
                },
            },
        });
        const company = item.relationships.company_id;
        company.relationships.warehouse_id.relationships = { company_id: company };

        const remoteCompany = {
            id: '1',
            type: 'companies',
            attributes: { name: 'A' },
            relationships: {},
        };
        const remoteWarehouse = {
            id: '2',
            type: 'warehouses',
            attributes: { name: 'W' },
            relationships: { company_id: remoteCompany },
        };
        remoteCompany.relationships.warehouse_id = remoteWarehouse;

        expect(item._remoteDataEquals({
            id: '9',
            type: 'orders',
            attributes: { state: 'STOCK_CHECK' },
            relationships: { company_id: remoteCompany },
        })).toBe(true);

        remoteCompany.attributes.name = 'B';
        expect(item._remoteDataEquals({
            id: '9',
            type: 'orders',
            attributes: { state: 'STOCK_CHECK' },
            relationships: { company_id: remoteCompany },
        })).toBe(false);
    });
});
