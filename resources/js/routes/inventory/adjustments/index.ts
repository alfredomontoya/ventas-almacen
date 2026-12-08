import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::store
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:17
 * @route '/inventory/adjustments'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventory/adjustments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::store
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:17
 * @route '/inventory/adjustments'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::store
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:17
 * @route '/inventory/adjustments'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})
const adjustments = {
    store: Object.assign(store, store),
}

export default adjustments