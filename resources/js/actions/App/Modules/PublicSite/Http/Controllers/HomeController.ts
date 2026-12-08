import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Modules\PublicSite\Http\Controllers\HomeController::__invoke
 * @see app/Modules/PublicSite/Http/Controllers/HomeController.php:12
 * @route '/'
 */
const HomeController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: HomeController.url(options),
    method: 'get',
})

HomeController.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\PublicSite\Http\Controllers\HomeController::__invoke
 * @see app/Modules/PublicSite/Http/Controllers/HomeController.php:12
 * @route '/'
 */
HomeController.url = (options?: RouteQueryOptions) => {
    return HomeController.definition.url + queryParams(options)
}

/**
* @see \App\Modules\PublicSite\Http\Controllers\HomeController::__invoke
 * @see app/Modules/PublicSite/Http/Controllers/HomeController.php:12
 * @route '/'
 */
HomeController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: HomeController.url(options),
    method: 'get',
})
/**
* @see \App\Modules\PublicSite\Http\Controllers\HomeController::__invoke
 * @see app/Modules/PublicSite/Http/Controllers/HomeController.php:12
 * @route '/'
 */
HomeController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: HomeController.url(options),
    method: 'head',
})
export default HomeController