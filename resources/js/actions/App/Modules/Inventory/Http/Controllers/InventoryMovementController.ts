import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::adjust
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:17
 * @route '/inventory/adjustments'
 */
export const adjust = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: adjust.url(options),
    method: 'post',
})

adjust.definition = {
    methods: ["post"],
    url: '/inventory/adjustments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::adjust
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:17
 * @route '/inventory/adjustments'
 */
adjust.url = (options?: RouteQueryOptions) => {
    return adjust.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::adjust
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:17
 * @route '/inventory/adjustments'
 */
adjust.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: adjust.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::transfer
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:33
 * @route '/inventory/transfers'
 */
export const transfer = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: transfer.url(options),
    method: 'post',
})

transfer.definition = {
    methods: ["post"],
    url: '/inventory/transfers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::transfer
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:33
 * @route '/inventory/transfers'
 */
transfer.url = (options?: RouteQueryOptions) => {
    return transfer.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Inventory\Http\Controllers\InventoryMovementController::transfer
 * @see app/Modules/Inventory/Http/Controllers/InventoryMovementController.php:33
 * @route '/inventory/transfers'
 */
transfer.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: transfer.url(options),
    method: 'post',
})
const InventoryMovementController = { adjust, transfer }

export default InventoryMovementController