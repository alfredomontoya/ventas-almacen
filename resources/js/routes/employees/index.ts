import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::index
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:24
 * @route '/employees'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/employees',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::index
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:24
 * @route '/employees'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::index
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:24
 * @route '/employees'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::index
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:24
 * @route '/employees'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::store
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:57
 * @route '/employees'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/employees',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::store
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:57
 * @route '/employees'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::store
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:57
 * @route '/employees'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::update
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:64
 * @route '/employees/{employee}'
 */
export const update = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/employees/{employee}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::update
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:64
 * @route '/employees/{employee}'
 */
update.url = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { employee: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { employee: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    employee: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        employee: typeof args.employee === 'object'
                ? args.employee.id
                : args.employee,
                }

    return update.definition.url
            .replace('{employee}', parsedArgs.employee.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::update
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:64
 * @route '/employees/{employee}'
 */
update.put = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::update
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:64
 * @route '/employees/{employee}'
 */
update.patch = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::toggle
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:71
 * @route '/employees/{employee}/toggle'
 */
export const toggle = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})

toggle.definition = {
    methods: ["patch"],
    url: '/employees/{employee}/toggle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::toggle
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:71
 * @route '/employees/{employee}/toggle'
 */
toggle.url = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { employee: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { employee: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    employee: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        employee: typeof args.employee === 'object'
                ? args.employee.id
                : args.employee,
                }

    return toggle.definition.url
            .replace('{employee}', parsedArgs.employee.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Modules\Employees\Http\Controllers\EmployeeController::toggle
 * @see app/Modules/Employees/Http/Controllers/EmployeeController.php:71
 * @route '/employees/{employee}/toggle'
 */
toggle.patch = (args: { employee: number | { id: number } } | [employee: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggle.url(args, options),
    method: 'patch',
})
const employees = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
toggle: Object.assign(toggle, toggle),
}

export default employees