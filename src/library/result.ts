// This would be cool https://github.com/dmmulroy/better-result/blob/main/src/result.ts

export type ResultOf<TValue, TError = unknown> =
	| ResultError<TError>
	| { readonly ok: true; readonly value: TValue }

type ResultError<TError> = { readonly error: TError; readonly ok: false }

/** Wraps a value in a successful Result. */
function ok<T>(value: T): ResultOf<T, never> {
	return { ok: true, value }
}

/** Wraps an error in a failed Result. */
function error<TError>(resultError: TError): ResultOf<never, TError> {
	return { error: resultError, ok: false }
}

/** Wraps a sync throwing function into a Result with `unknown` error. */
function fromTryCatch<T>(function_: () => T): ResultOf<T, unknown> {
	try {
		return ok(function_())
	} catch (caughtError) {
		return error(caughtError)
	}
}

/** Transform the value if ok. */
function map<T, TOutput>(
	mapper: (value: T) => TOutput
): <TError>(result: ResultOf<T, TError>) => ResultOf<TOutput, TError> {
	return (result) => (result.ok ? ok(mapper(result.value)) : result)
}

/** Transform the error if not ok. */
function mapError<TError, TNewError>(
	mapper: (error: TError) => TNewError
): <T>(result: ResultOf<T, TError>) => ResultOf<T, TNewError> {
	return (result) => (result.ok ? result : error(mapper(result.error)))
}

/** If ok, chain a Result-returning function. Widens error type to `TError | TNewError`. */
function andThen<T, TOutput, TNewError>(
	function_: (value: T) => ResultOf<TOutput, TNewError>
): <TError>(
	result: ResultOf<T, TError>
) => ResultOf<TOutput, TError | TNewError> {
	return (result) => (result.ok ? function_(result.value) : result)
}

/** Unwrap the value or return a default. */
function getOrDefault<TDefault>(
	default_: TDefault
): <T>(result: ResultOf<T, unknown>) => T | TDefault {
	return (result) => (result.ok ? result.value : default_)
}

/** Unwrap the value or throw the error. */
function getOrThrow<T, TError>(result: ResultOf<T, TError>): T {
	if (result.ok) return result.value

	throw result.error
}

/** Exhaustive pattern match on a Result. */
function fromOption<T, TOutput, TError, TErrorDefined>(
	mapDefined: (value: T) => ResultOf<TOutput, TErrorDefined>,
	mapUndefined: () => ResultOf<never, TError>
): (option: T | undefined) => ResultOf<TOutput, TError | TErrorDefined> {
	return (option) => (option ? mapDefined(option) : mapUndefined())
}

function isError<TOutput, TError>(
	result: ResultOf<TOutput, TError>
): result is ResultError<TError> {
	return !result.ok
}

function match<T, TError, TOutput>(handlers: {
	readonly error: (error: TError) => TOutput
	readonly ok: (value: T) => TOutput
}): (result: ResultOf<T, TError>) => TOutput {
	return (result) =>
		result.ok ? handlers.ok(result.value) : handlers.error(result.error)
}

/**
 * Pipeable Result helpers for explicit error handling without exceptions.
 * Use with Remeda's `pipe()`.
 */
export const Result = {
	andThen,
	error: error,
	fromOption,
	fromTryCatch,
	getOrDefault,
	getOrThrow,
	isError,
	map,
	mapError,
	match,
	ok
}
