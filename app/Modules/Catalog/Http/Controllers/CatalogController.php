<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Catalog\Services\CatalogImageService;
use App\Modules\Catalog\Services\CatalogRecordService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

abstract class CatalogController extends Controller
{
    use HandlesTableQuery;

    private ?CatalogImageService $imageService = null;

    /**
     * @return class-string<Model>
     */
    abstract protected function modelClass(): string;

    abstract protected function module(): string;

    abstract protected function pluralKey(): string;

    /**
     * @param  list<string>  $searchColumns
     * @param  array<int|string, string>  $sortable
     * @param  list<string>  $relations
     */
    protected function paginate(
        Request $request,
        array $searchColumns = ['name'],
        array $sortable = ['name', 'description', 'active'],
        array $relations = [],
        ?string $categoryColumn = null
    ): LengthAwarePaginator {
        $query = $this->modelClass()::query()->with($relations);
        $search = trim((string) $request->input('q', ''));

        if ($search !== '') {
            $query->where(function (Builder $builder) use ($searchColumns, $search): void {
                foreach ($searchColumns as $column) {
                    $builder->orWhere($column, 'like', "%{$search}%");
                }
            });
        }

        if ($request->filled('active')) {
            $query->where('active', filter_var($request->input('active'), FILTER_VALIDATE_BOOLEAN));
        }

        if ($categoryColumn !== null && $request->filled('category_id')) {
            $query->where($categoryColumn, (int) $request->input('category_id'));
        }

        $this->applyTableSort($query, $request, $sortable);

        return $query->paginate($this->tablePerPage($request))->withQueryString();
    }

    /**
     * @return array{q:string,active:?string,category_id:?string}
     */
    protected function filters(Request $request): array
    {
        $active = $request->input('active');
        $categoryId = $request->input('category_id');

        return [
            'q' => trim((string) $request->input('q', '')),
            'active' => is_string($active) || is_int($active) ? (string) $active : null,
            'category_id' => is_string($categoryId) || is_int($categoryId) ? (string) $categoryId : null,
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    protected function saveRecord(
        Request $request,
        array $data,
        CatalogRecordService $records,
        CatalogImageService $images,
        ?Model $record = null,
        ?string $imageField = null
    ): Model {
        $oldPath = $record !== null ? $record->getAttribute('image_path') : null;
        $newPath = null;
        $saved = $record;

        DB::transaction(function () use (&$newPath, &$saved, $data, $images, $imageField, $record, $request, $records): void {
            unset($data['image']);

            if ($imageField !== null) {
                $file = $request->file($imageField);
                if ($file instanceof UploadedFile) {
                    $newPath = $images->store($file, $this->pluralKey());
                    $data['image_path'] = $newPath;
                }
            }

            if ($record !== null) {
                $saved = $records->update($record, $data, $this->module(), $request, array_keys($data));

                return;
            }

            $saved = $records->create($this->modelClass(), $data, $this->module(), $request);
        });

        if (is_string($oldPath) && is_string($newPath) && $oldPath !== $newPath) {
            $images->delete($oldPath);
        }

        /** @var Model $saved */
        return $saved;
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    protected function pageData(string $key, LengthAwarePaginator $paginator, Request $request, array $payload = [], array $options = []): array
    {
        return array_merge([
            $key => $paginator->through(fn (Model $record): array => $this->serialize($record)),
            'filters' => $this->filters($request),
        ], $options, $payload);
    }

    protected function imageUrl(?string $path): ?string
    {
        $this->imageService ??= app(CatalogImageService::class);

        return $this->imageService->url($path);
    }

    /**
     * @return array<string, mixed>
     */
    abstract protected function serialize(Model $record): array;

    /**
     * @param  iterable<mixed>  $models
     * @return list<array{id:int,name:string}>
     */
    protected function optionList(iterable $models): array
    {
        $options = [];

        foreach ($models as $model) {
            if (! $model instanceof Model) {
                continue;
            }

            $options[] = [
                'id' => (int) $model->getAttribute('id'),
                'name' => (string) $model->getAttribute('name'),
            ];
        }

        return $options;
    }
}
