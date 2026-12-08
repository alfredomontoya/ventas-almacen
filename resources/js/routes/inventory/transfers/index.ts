import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::store
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:33
 * @route '/inventory/transfers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventory/transfers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::store
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:33
 * @route '/inventory/transfers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::store
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:33
 * @route '/inventory/transfers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const transfers = {
    store: Object.assign(store, store),
}

export default transfers