import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
/**
* @see \App\Modules\Inventory\Http\Controllers\KardexController::index
 * @see app/Modules/Inventory/Http/Controllers/KardexController.php:20
 * @route '/kardex'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/kardex',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Inventory\Http\Controllers\KardexController::index
 * @see app/Modules/Inventory/Http/Controllers/KardexController.php:20
 * @route '/kardex'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Inventory\Http\Controllers\KardexController::index
 * @see app/Modules/Inventory/Http/Controllers/KardexController.php:20
 * @route '/kardex'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Inventory\Http\Controllers\KardexController::index
 * @see app/Modules/Inventory/Http/Controllers/KardexController.php:20
 * @route '/kardex'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})
const kardex = {
    index: Object.assign(index, index),
}

export default kardex