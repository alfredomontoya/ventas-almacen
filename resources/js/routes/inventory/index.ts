import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import adjustments from './adjustments'
import transfers from './transfers'
/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryController::index
 * @see app/Modules/Inventory/Http/Controllers/InventoryController.php:20
 * @route '/inventory'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventory',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryController::index
 * @see app/Modules/Inventory/Http/Controllers/InventoryController.php:20
 * @route '/inventory'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryController::index
 * @see app/Modules/Inventory/Http/Controllers/InventoryController.php:20
 * @route '/inventory'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryController::index
 * @see app/Modules/Inventory/Http/Controllers/InventoryController.php:20
 * @route '/inventory'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})
const inventory = {
    index: Object.assign(index, index),
adjustments: Object.assign(adjustments, adjustments),
transfers: Object.assign(transfers, transfers),
}

export default inventory