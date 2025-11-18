<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactRequest;
use App\Http\Requests\UpdateContactRequest;
use App\Http\Resources\ContactResource;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class ContactController extends Controller
{

    /**
     * Display a listing of the resource with pagination.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $page = $request->get('page', 1);
            $perPage = $request->get('per_page', 15);
            $search = $request->get('search', '');

            $query = Contact::query();

            if (!empty($search)) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('company', 'like', "%{$search}%")
                      ->orWhere('phone', 'like', "%{$search}%");
                });
            }

            // Simple caching: unique key per page/search combo
            $cacheKey = "contacts:list:p{$page}:pp{$perPage}:s" . md5($search);
            
            try {
                $contacts = Cache::remember($cacheKey, 120, function () use ($query, $perPage, $page) {
                    return $query->orderBy('created_at', 'desc')->paginate($perPage, ['*'], 'page', $page);
                });
            } catch (\Throwable $cacheException) {
                Log::warning('Cache unavailable for contacts index: ' . $cacheException->getMessage());
                $contacts = $query->orderBy('created_at', 'desc')->paginate($perPage, ['*'], 'page', $page);
            }

            return ContactResource::collection($contacts)->response();
        } catch (\Exception $e) {
            Log::error('Error fetching contacts: ' . $e->getMessage());
            Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'message' => 'Error fetching contacts',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreContactRequest $request): JsonResponse
    {
        try {
            $contact = Contact::create($request->validated());

            try {
                Cache::flush();
            } catch (\Throwable $cacheException) {
                Log::warning('Cache flush skipped for contact store: ' . $cacheException->getMessage());
            }

            return response()->json([
                'message' => 'Contact created successfully',
                'data' => new ContactResource($contact)
            ], 201);
        } catch (\Exception $e) {
            Log::error('Error creating contact: ' . $e->getMessage());
            return response()->json([
                'message' => 'Error creating contact',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Display the specified resource with interactions.
     */
    public function show(string $id): JsonResponse
    {
        try {
            $cacheKey = "contacts:show:{$id}";
            
            try {
                $contact = Cache::remember($cacheKey, 120, function () use ($id) {
                    return Contact::with('interactions')->findOrFail($id);
                });
            } catch (\Throwable $cacheException) {
                if ($cacheException instanceof \Illuminate\Database\Eloquent\ModelNotFoundException) {
                    throw $cacheException;
                }
                Log::warning('Cache unavailable for contact show: ' . $cacheException->getMessage());
                $contact = Contact::with('interactions')->findOrFail($id);
            }
            
            return (new ContactResource($contact))->response();
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Contact not found'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error fetching contact: ' . $e->getMessage());
            return response()->json([
                'message' => 'Error fetching contact',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateContactRequest $request, string $id): JsonResponse
    {
        try {
            $contact = Contact::findOrFail($id);
            $contact->update($request->validated());

            try {
                Cache::flush();
            } catch (\Throwable $cacheException) {
                Log::warning('Cache flush skipped for contact update: ' . $cacheException->getMessage());
            }

            return response()->json([
                'message' => 'Contact updated successfully',
                'data' => new ContactResource($contact)
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Contact not found'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error updating contact: ' . $e->getMessage());
            return response()->json([
                'message' => 'Error updating contact',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        try {
            $contact = Contact::findOrFail($id);
            $contact->delete();

            try {
                Cache::flush();
            } catch (\Throwable $cacheException) {
                Log::warning('Cache flush skipped for contact destroy: ' . $cacheException->getMessage());
            }

            return response()->json([
                'message' => 'Contact deleted successfully'
            ], 200);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Contact not found'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error deleting contact: ' . $e->getMessage());
            return response()->json([
                'message' => 'Error deleting contact',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }
}
