
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model leads
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 */
export type leads = $Result.DefaultSelection<Prisma.$leadsPayload>
/**
 * Model salesman
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 */
export type salesman = $Result.DefaultSelection<Prisma.$salesmanPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Leads
 * const leads = await prisma.leads.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Leads
   * const leads = await prisma.leads.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.leads`: Exposes CRUD operations for the **leads** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Leads
    * const leads = await prisma.leads.findMany()
    * ```
    */
  get leads(): Prisma.leadsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.salesman`: Exposes CRUD operations for the **salesman** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Salesmen
    * const salesmen = await prisma.salesman.findMany()
    * ```
    */
  get salesman(): Prisma.salesmanDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.6.0
   * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    leads: 'leads',
    salesman: 'salesman'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "leads" | "salesman"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      leads: {
        payload: Prisma.$leadsPayload<ExtArgs>
        fields: Prisma.leadsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.leadsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.leadsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>
          }
          findFirst: {
            args: Prisma.leadsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.leadsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>
          }
          findMany: {
            args: Prisma.leadsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>[]
          }
          create: {
            args: Prisma.leadsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>
          }
          createMany: {
            args: Prisma.leadsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.leadsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>[]
          }
          delete: {
            args: Prisma.leadsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>
          }
          update: {
            args: Prisma.leadsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>
          }
          deleteMany: {
            args: Prisma.leadsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.leadsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.leadsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>[]
          }
          upsert: {
            args: Prisma.leadsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$leadsPayload>
          }
          aggregate: {
            args: Prisma.LeadsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLeads>
          }
          groupBy: {
            args: Prisma.leadsGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeadsGroupByOutputType>[]
          }
          count: {
            args: Prisma.leadsCountArgs<ExtArgs>
            result: $Utils.Optional<LeadsCountAggregateOutputType> | number
          }
        }
      }
      salesman: {
        payload: Prisma.$salesmanPayload<ExtArgs>
        fields: Prisma.salesmanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.salesmanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.salesmanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>
          }
          findFirst: {
            args: Prisma.salesmanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.salesmanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>
          }
          findMany: {
            args: Prisma.salesmanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>[]
          }
          create: {
            args: Prisma.salesmanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>
          }
          createMany: {
            args: Prisma.salesmanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.salesmanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>[]
          }
          delete: {
            args: Prisma.salesmanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>
          }
          update: {
            args: Prisma.salesmanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>
          }
          deleteMany: {
            args: Prisma.salesmanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.salesmanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.salesmanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>[]
          }
          upsert: {
            args: Prisma.salesmanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$salesmanPayload>
          }
          aggregate: {
            args: Prisma.SalesmanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSalesman>
          }
          groupBy: {
            args: Prisma.salesmanGroupByArgs<ExtArgs>
            result: $Utils.Optional<SalesmanGroupByOutputType>[]
          }
          count: {
            args: Prisma.salesmanCountArgs<ExtArgs>
            result: $Utils.Optional<SalesmanCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    leads?: leadsOmit
    salesman?: salesmanOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model leads
   */

  export type AggregateLeads = {
    _count: LeadsCountAggregateOutputType | null
    _avg: LeadsAvgAggregateOutputType | null
    _sum: LeadsSumAggregateOutputType | null
    _min: LeadsMinAggregateOutputType | null
    _max: LeadsMaxAggregateOutputType | null
  }

  export type LeadsAvgAggregateOutputType = {
    zid: number | null
    xleadid: number | null
    xstatus: number | null
  }

  export type LeadsSumAggregateOutputType = {
    zid: number | null
    xleadid: number | null
    xstatus: number | null
  }

  export type LeadsMinAggregateOutputType = {
    ztime: Date | null
    zutime: Date | null
    zid: number | null
    xleadid: number | null
    xsalesmanid: string | null
    xsalesmanname: string | null
    xshopaddress: string | null
    xshopname: string | null
    xlatitude: string | null
    xlangitude: string | null
    xmobile: string | null
    xshopownername: string | null
    xshopownernumber: string | null
    xshopowneremail: string | null
    xshopownercity: string | null
    xstate: string | null
    xzip: string | null
    xcountry: string | null
    xtitle: string | null
    xstatus: number | null
  }

  export type LeadsMaxAggregateOutputType = {
    ztime: Date | null
    zutime: Date | null
    zid: number | null
    xleadid: number | null
    xsalesmanid: string | null
    xsalesmanname: string | null
    xshopaddress: string | null
    xshopname: string | null
    xlatitude: string | null
    xlangitude: string | null
    xmobile: string | null
    xshopownername: string | null
    xshopownernumber: string | null
    xshopowneremail: string | null
    xshopownercity: string | null
    xstate: string | null
    xzip: string | null
    xcountry: string | null
    xtitle: string | null
    xstatus: number | null
  }

  export type LeadsCountAggregateOutputType = {
    ztime: number
    zutime: number
    zid: number
    xleadid: number
    xsalesmanid: number
    xsalesmanname: number
    xshopaddress: number
    xshopname: number
    xlatitude: number
    xlangitude: number
    xmobile: number
    xshopownername: number
    xshopownernumber: number
    xshopowneremail: number
    xshopownercity: number
    xstate: number
    xzip: number
    xcountry: number
    xtitle: number
    xstatus: number
    _all: number
  }


  export type LeadsAvgAggregateInputType = {
    zid?: true
    xleadid?: true
    xstatus?: true
  }

  export type LeadsSumAggregateInputType = {
    zid?: true
    xleadid?: true
    xstatus?: true
  }

  export type LeadsMinAggregateInputType = {
    ztime?: true
    zutime?: true
    zid?: true
    xleadid?: true
    xsalesmanid?: true
    xsalesmanname?: true
    xshopaddress?: true
    xshopname?: true
    xlatitude?: true
    xlangitude?: true
    xmobile?: true
    xshopownername?: true
    xshopownernumber?: true
    xshopowneremail?: true
    xshopownercity?: true
    xstate?: true
    xzip?: true
    xcountry?: true
    xtitle?: true
    xstatus?: true
  }

  export type LeadsMaxAggregateInputType = {
    ztime?: true
    zutime?: true
    zid?: true
    xleadid?: true
    xsalesmanid?: true
    xsalesmanname?: true
    xshopaddress?: true
    xshopname?: true
    xlatitude?: true
    xlangitude?: true
    xmobile?: true
    xshopownername?: true
    xshopownernumber?: true
    xshopowneremail?: true
    xshopownercity?: true
    xstate?: true
    xzip?: true
    xcountry?: true
    xtitle?: true
    xstatus?: true
  }

  export type LeadsCountAggregateInputType = {
    ztime?: true
    zutime?: true
    zid?: true
    xleadid?: true
    xsalesmanid?: true
    xsalesmanname?: true
    xshopaddress?: true
    xshopname?: true
    xlatitude?: true
    xlangitude?: true
    xmobile?: true
    xshopownername?: true
    xshopownernumber?: true
    xshopowneremail?: true
    xshopownercity?: true
    xstate?: true
    xzip?: true
    xcountry?: true
    xtitle?: true
    xstatus?: true
    _all?: true
  }

  export type LeadsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which leads to aggregate.
     */
    where?: leadsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of leads to fetch.
     */
    orderBy?: leadsOrderByWithRelationInput | leadsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: leadsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` leads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned leads
    **/
    _count?: true | LeadsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LeadsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LeadsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeadsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeadsMaxAggregateInputType
  }

  export type GetLeadsAggregateType<T extends LeadsAggregateArgs> = {
        [P in keyof T & keyof AggregateLeads]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLeads[P]>
      : GetScalarType<T[P], AggregateLeads[P]>
  }




  export type leadsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: leadsWhereInput
    orderBy?: leadsOrderByWithAggregationInput | leadsOrderByWithAggregationInput[]
    by: LeadsScalarFieldEnum[] | LeadsScalarFieldEnum
    having?: leadsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeadsCountAggregateInputType | true
    _avg?: LeadsAvgAggregateInputType
    _sum?: LeadsSumAggregateInputType
    _min?: LeadsMinAggregateInputType
    _max?: LeadsMaxAggregateInputType
  }

  export type LeadsGroupByOutputType = {
    ztime: Date | null
    zutime: Date | null
    zid: number
    xleadid: number
    xsalesmanid: string
    xsalesmanname: string | null
    xshopaddress: string | null
    xshopname: string | null
    xlatitude: string | null
    xlangitude: string | null
    xmobile: string | null
    xshopownername: string | null
    xshopownernumber: string | null
    xshopowneremail: string | null
    xshopownercity: string | null
    xstate: string | null
    xzip: string | null
    xcountry: string | null
    xtitle: string | null
    xstatus: number
    _count: LeadsCountAggregateOutputType | null
    _avg: LeadsAvgAggregateOutputType | null
    _sum: LeadsSumAggregateOutputType | null
    _min: LeadsMinAggregateOutputType | null
    _max: LeadsMaxAggregateOutputType | null
  }

  type GetLeadsGroupByPayload<T extends leadsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeadsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeadsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeadsGroupByOutputType[P]>
            : GetScalarType<T[P], LeadsGroupByOutputType[P]>
        }
      >
    >


  export type leadsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xleadid?: boolean
    xsalesmanid?: boolean
    xsalesmanname?: boolean
    xshopaddress?: boolean
    xshopname?: boolean
    xlatitude?: boolean
    xlangitude?: boolean
    xmobile?: boolean
    xshopownername?: boolean
    xshopownernumber?: boolean
    xshopowneremail?: boolean
    xshopownercity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }, ExtArgs["result"]["leads"]>

  export type leadsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xleadid?: boolean
    xsalesmanid?: boolean
    xsalesmanname?: boolean
    xshopaddress?: boolean
    xshopname?: boolean
    xlatitude?: boolean
    xlangitude?: boolean
    xmobile?: boolean
    xshopownername?: boolean
    xshopownernumber?: boolean
    xshopowneremail?: boolean
    xshopownercity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }, ExtArgs["result"]["leads"]>

  export type leadsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xleadid?: boolean
    xsalesmanid?: boolean
    xsalesmanname?: boolean
    xshopaddress?: boolean
    xshopname?: boolean
    xlatitude?: boolean
    xlangitude?: boolean
    xmobile?: boolean
    xshopownername?: boolean
    xshopownernumber?: boolean
    xshopowneremail?: boolean
    xshopownercity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }, ExtArgs["result"]["leads"]>

  export type leadsSelectScalar = {
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xleadid?: boolean
    xsalesmanid?: boolean
    xsalesmanname?: boolean
    xshopaddress?: boolean
    xshopname?: boolean
    xlatitude?: boolean
    xlangitude?: boolean
    xmobile?: boolean
    xshopownername?: boolean
    xshopownernumber?: boolean
    xshopowneremail?: boolean
    xshopownercity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }

  export type leadsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ztime" | "zutime" | "zid" | "xleadid" | "xsalesmanid" | "xsalesmanname" | "xshopaddress" | "xshopname" | "xlatitude" | "xlangitude" | "xmobile" | "xshopownername" | "xshopownernumber" | "xshopowneremail" | "xshopownercity" | "xstate" | "xzip" | "xcountry" | "xtitle" | "xstatus", ExtArgs["result"]["leads"]>

  export type $leadsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "leads"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      ztime: Date | null
      zutime: Date | null
      zid: number
      xleadid: number
      xsalesmanid: string
      xsalesmanname: string | null
      xshopaddress: string | null
      xshopname: string | null
      xlatitude: string | null
      xlangitude: string | null
      xmobile: string | null
      xshopownername: string | null
      xshopownernumber: string | null
      xshopowneremail: string | null
      xshopownercity: string | null
      xstate: string | null
      xzip: string | null
      xcountry: string | null
      xtitle: string | null
      xstatus: number
    }, ExtArgs["result"]["leads"]>
    composites: {}
  }

  type leadsGetPayload<S extends boolean | null | undefined | leadsDefaultArgs> = $Result.GetResult<Prisma.$leadsPayload, S>

  type leadsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<leadsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LeadsCountAggregateInputType | true
    }

  export interface leadsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['leads'], meta: { name: 'leads' } }
    /**
     * Find zero or one Leads that matches the filter.
     * @param {leadsFindUniqueArgs} args - Arguments to find a Leads
     * @example
     * // Get one Leads
     * const leads = await prisma.leads.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends leadsFindUniqueArgs>(args: SelectSubset<T, leadsFindUniqueArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Leads that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {leadsFindUniqueOrThrowArgs} args - Arguments to find a Leads
     * @example
     * // Get one Leads
     * const leads = await prisma.leads.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends leadsFindUniqueOrThrowArgs>(args: SelectSubset<T, leadsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Leads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {leadsFindFirstArgs} args - Arguments to find a Leads
     * @example
     * // Get one Leads
     * const leads = await prisma.leads.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends leadsFindFirstArgs>(args?: SelectSubset<T, leadsFindFirstArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Leads that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {leadsFindFirstOrThrowArgs} args - Arguments to find a Leads
     * @example
     * // Get one Leads
     * const leads = await prisma.leads.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends leadsFindFirstOrThrowArgs>(args?: SelectSubset<T, leadsFindFirstOrThrowArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Leads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {leadsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Leads
     * const leads = await prisma.leads.findMany()
     * 
     * // Get first 10 Leads
     * const leads = await prisma.leads.findMany({ take: 10 })
     * 
     * // Only select the `ztime`
     * const leadsWithZtimeOnly = await prisma.leads.findMany({ select: { ztime: true } })
     * 
     */
    findMany<T extends leadsFindManyArgs>(args?: SelectSubset<T, leadsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Leads.
     * @param {leadsCreateArgs} args - Arguments to create a Leads.
     * @example
     * // Create one Leads
     * const Leads = await prisma.leads.create({
     *   data: {
     *     // ... data to create a Leads
     *   }
     * })
     * 
     */
    create<T extends leadsCreateArgs>(args: SelectSubset<T, leadsCreateArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Leads.
     * @param {leadsCreateManyArgs} args - Arguments to create many Leads.
     * @example
     * // Create many Leads
     * const leads = await prisma.leads.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends leadsCreateManyArgs>(args?: SelectSubset<T, leadsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Leads and returns the data saved in the database.
     * @param {leadsCreateManyAndReturnArgs} args - Arguments to create many Leads.
     * @example
     * // Create many Leads
     * const leads = await prisma.leads.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Leads and only return the `ztime`
     * const leadsWithZtimeOnly = await prisma.leads.createManyAndReturn({
     *   select: { ztime: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends leadsCreateManyAndReturnArgs>(args?: SelectSubset<T, leadsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Leads.
     * @param {leadsDeleteArgs} args - Arguments to delete one Leads.
     * @example
     * // Delete one Leads
     * const Leads = await prisma.leads.delete({
     *   where: {
     *     // ... filter to delete one Leads
     *   }
     * })
     * 
     */
    delete<T extends leadsDeleteArgs>(args: SelectSubset<T, leadsDeleteArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Leads.
     * @param {leadsUpdateArgs} args - Arguments to update one Leads.
     * @example
     * // Update one Leads
     * const leads = await prisma.leads.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends leadsUpdateArgs>(args: SelectSubset<T, leadsUpdateArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Leads.
     * @param {leadsDeleteManyArgs} args - Arguments to filter Leads to delete.
     * @example
     * // Delete a few Leads
     * const { count } = await prisma.leads.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends leadsDeleteManyArgs>(args?: SelectSubset<T, leadsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Leads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {leadsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Leads
     * const leads = await prisma.leads.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends leadsUpdateManyArgs>(args: SelectSubset<T, leadsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Leads and returns the data updated in the database.
     * @param {leadsUpdateManyAndReturnArgs} args - Arguments to update many Leads.
     * @example
     * // Update many Leads
     * const leads = await prisma.leads.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Leads and only return the `ztime`
     * const leadsWithZtimeOnly = await prisma.leads.updateManyAndReturn({
     *   select: { ztime: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends leadsUpdateManyAndReturnArgs>(args: SelectSubset<T, leadsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Leads.
     * @param {leadsUpsertArgs} args - Arguments to update or create a Leads.
     * @example
     * // Update or create a Leads
     * const leads = await prisma.leads.upsert({
     *   create: {
     *     // ... data to create a Leads
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Leads we want to update
     *   }
     * })
     */
    upsert<T extends leadsUpsertArgs>(args: SelectSubset<T, leadsUpsertArgs<ExtArgs>>): Prisma__leadsClient<$Result.GetResult<Prisma.$leadsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Leads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {leadsCountArgs} args - Arguments to filter Leads to count.
     * @example
     * // Count the number of Leads
     * const count = await prisma.leads.count({
     *   where: {
     *     // ... the filter for the Leads we want to count
     *   }
     * })
    **/
    count<T extends leadsCountArgs>(
      args?: Subset<T, leadsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeadsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Leads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LeadsAggregateArgs>(args: Subset<T, LeadsAggregateArgs>): Prisma.PrismaPromise<GetLeadsAggregateType<T>>

    /**
     * Group by Leads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {leadsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends leadsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: leadsGroupByArgs['orderBy'] }
        : { orderBy?: leadsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, leadsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeadsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the leads model
   */
  readonly fields: leadsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for leads.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__leadsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the leads model
   */
  interface leadsFieldRefs {
    readonly ztime: FieldRef<"leads", 'DateTime'>
    readonly zutime: FieldRef<"leads", 'DateTime'>
    readonly zid: FieldRef<"leads", 'Int'>
    readonly xleadid: FieldRef<"leads", 'Int'>
    readonly xsalesmanid: FieldRef<"leads", 'String'>
    readonly xsalesmanname: FieldRef<"leads", 'String'>
    readonly xshopaddress: FieldRef<"leads", 'String'>
    readonly xshopname: FieldRef<"leads", 'String'>
    readonly xlatitude: FieldRef<"leads", 'String'>
    readonly xlangitude: FieldRef<"leads", 'String'>
    readonly xmobile: FieldRef<"leads", 'String'>
    readonly xshopownername: FieldRef<"leads", 'String'>
    readonly xshopownernumber: FieldRef<"leads", 'String'>
    readonly xshopowneremail: FieldRef<"leads", 'String'>
    readonly xshopownercity: FieldRef<"leads", 'String'>
    readonly xstate: FieldRef<"leads", 'String'>
    readonly xzip: FieldRef<"leads", 'String'>
    readonly xcountry: FieldRef<"leads", 'String'>
    readonly xtitle: FieldRef<"leads", 'String'>
    readonly xstatus: FieldRef<"leads", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * leads findUnique
   */
  export type leadsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * Filter, which leads to fetch.
     */
    where: leadsWhereUniqueInput
  }

  /**
   * leads findUniqueOrThrow
   */
  export type leadsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * Filter, which leads to fetch.
     */
    where: leadsWhereUniqueInput
  }

  /**
   * leads findFirst
   */
  export type leadsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * Filter, which leads to fetch.
     */
    where?: leadsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of leads to fetch.
     */
    orderBy?: leadsOrderByWithRelationInput | leadsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for leads.
     */
    cursor?: leadsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` leads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of leads.
     */
    distinct?: LeadsScalarFieldEnum | LeadsScalarFieldEnum[]
  }

  /**
   * leads findFirstOrThrow
   */
  export type leadsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * Filter, which leads to fetch.
     */
    where?: leadsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of leads to fetch.
     */
    orderBy?: leadsOrderByWithRelationInput | leadsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for leads.
     */
    cursor?: leadsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` leads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of leads.
     */
    distinct?: LeadsScalarFieldEnum | LeadsScalarFieldEnum[]
  }

  /**
   * leads findMany
   */
  export type leadsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * Filter, which leads to fetch.
     */
    where?: leadsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of leads to fetch.
     */
    orderBy?: leadsOrderByWithRelationInput | leadsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing leads.
     */
    cursor?: leadsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` leads.
     */
    skip?: number
    distinct?: LeadsScalarFieldEnum | LeadsScalarFieldEnum[]
  }

  /**
   * leads create
   */
  export type leadsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * The data needed to create a leads.
     */
    data: XOR<leadsCreateInput, leadsUncheckedCreateInput>
  }

  /**
   * leads createMany
   */
  export type leadsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many leads.
     */
    data: leadsCreateManyInput | leadsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * leads createManyAndReturn
   */
  export type leadsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * The data used to create many leads.
     */
    data: leadsCreateManyInput | leadsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * leads update
   */
  export type leadsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * The data needed to update a leads.
     */
    data: XOR<leadsUpdateInput, leadsUncheckedUpdateInput>
    /**
     * Choose, which leads to update.
     */
    where: leadsWhereUniqueInput
  }

  /**
   * leads updateMany
   */
  export type leadsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update leads.
     */
    data: XOR<leadsUpdateManyMutationInput, leadsUncheckedUpdateManyInput>
    /**
     * Filter which leads to update
     */
    where?: leadsWhereInput
    /**
     * Limit how many leads to update.
     */
    limit?: number
  }

  /**
   * leads updateManyAndReturn
   */
  export type leadsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * The data used to update leads.
     */
    data: XOR<leadsUpdateManyMutationInput, leadsUncheckedUpdateManyInput>
    /**
     * Filter which leads to update
     */
    where?: leadsWhereInput
    /**
     * Limit how many leads to update.
     */
    limit?: number
  }

  /**
   * leads upsert
   */
  export type leadsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * The filter to search for the leads to update in case it exists.
     */
    where: leadsWhereUniqueInput
    /**
     * In case the leads found by the `where` argument doesn't exist, create a new leads with this data.
     */
    create: XOR<leadsCreateInput, leadsUncheckedCreateInput>
    /**
     * In case the leads was found with the provided `where` argument, update it with this data.
     */
    update: XOR<leadsUpdateInput, leadsUncheckedUpdateInput>
  }

  /**
   * leads delete
   */
  export type leadsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
    /**
     * Filter which leads to delete.
     */
    where: leadsWhereUniqueInput
  }

  /**
   * leads deleteMany
   */
  export type leadsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which leads to delete
     */
    where?: leadsWhereInput
    /**
     * Limit how many leads to delete.
     */
    limit?: number
  }

  /**
   * leads without action
   */
  export type leadsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the leads
     */
    select?: leadsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the leads
     */
    omit?: leadsOmit<ExtArgs> | null
  }


  /**
   * Model salesman
   */

  export type AggregateSalesman = {
    _count: SalesmanCountAggregateOutputType | null
    _avg: SalesmanAvgAggregateOutputType | null
    _sum: SalesmanSumAggregateOutputType | null
    _min: SalesmanMinAggregateOutputType | null
    _max: SalesmanMaxAggregateOutputType | null
  }

  export type SalesmanAvgAggregateOutputType = {
    zid: number | null
    xstatus: number | null
  }

  export type SalesmanSumAggregateOutputType = {
    zid: number | null
    xstatus: number | null
  }

  export type SalesmanMinAggregateOutputType = {
    ztime: Date | null
    zutime: Date | null
    zid: number | null
    xsalesmanid: string | null
    xshortname: string | null
    xfullname: string | null
    xemail: string | null
    xphone: string | null
    xmobile: string | null
    xnid: string | null
    xpassword: string | null
    xaddress1: string | null
    xaddress2: string | null
    xcity: string | null
    xstate: string | null
    xzip: string | null
    xcountry: string | null
    xtitle: string | null
    xstatus: number | null
  }

  export type SalesmanMaxAggregateOutputType = {
    ztime: Date | null
    zutime: Date | null
    zid: number | null
    xsalesmanid: string | null
    xshortname: string | null
    xfullname: string | null
    xemail: string | null
    xphone: string | null
    xmobile: string | null
    xnid: string | null
    xpassword: string | null
    xaddress1: string | null
    xaddress2: string | null
    xcity: string | null
    xstate: string | null
    xzip: string | null
    xcountry: string | null
    xtitle: string | null
    xstatus: number | null
  }

  export type SalesmanCountAggregateOutputType = {
    ztime: number
    zutime: number
    zid: number
    xsalesmanid: number
    xshortname: number
    xfullname: number
    xemail: number
    xphone: number
    xmobile: number
    xnid: number
    xpassword: number
    xaddress1: number
    xaddress2: number
    xcity: number
    xstate: number
    xzip: number
    xcountry: number
    xtitle: number
    xstatus: number
    _all: number
  }


  export type SalesmanAvgAggregateInputType = {
    zid?: true
    xstatus?: true
  }

  export type SalesmanSumAggregateInputType = {
    zid?: true
    xstatus?: true
  }

  export type SalesmanMinAggregateInputType = {
    ztime?: true
    zutime?: true
    zid?: true
    xsalesmanid?: true
    xshortname?: true
    xfullname?: true
    xemail?: true
    xphone?: true
    xmobile?: true
    xnid?: true
    xpassword?: true
    xaddress1?: true
    xaddress2?: true
    xcity?: true
    xstate?: true
    xzip?: true
    xcountry?: true
    xtitle?: true
    xstatus?: true
  }

  export type SalesmanMaxAggregateInputType = {
    ztime?: true
    zutime?: true
    zid?: true
    xsalesmanid?: true
    xshortname?: true
    xfullname?: true
    xemail?: true
    xphone?: true
    xmobile?: true
    xnid?: true
    xpassword?: true
    xaddress1?: true
    xaddress2?: true
    xcity?: true
    xstate?: true
    xzip?: true
    xcountry?: true
    xtitle?: true
    xstatus?: true
  }

  export type SalesmanCountAggregateInputType = {
    ztime?: true
    zutime?: true
    zid?: true
    xsalesmanid?: true
    xshortname?: true
    xfullname?: true
    xemail?: true
    xphone?: true
    xmobile?: true
    xnid?: true
    xpassword?: true
    xaddress1?: true
    xaddress2?: true
    xcity?: true
    xstate?: true
    xzip?: true
    xcountry?: true
    xtitle?: true
    xstatus?: true
    _all?: true
  }

  export type SalesmanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which salesman to aggregate.
     */
    where?: salesmanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salesmen to fetch.
     */
    orderBy?: salesmanOrderByWithRelationInput | salesmanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: salesmanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salesmen from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salesmen.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned salesmen
    **/
    _count?: true | SalesmanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SalesmanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SalesmanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SalesmanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SalesmanMaxAggregateInputType
  }

  export type GetSalesmanAggregateType<T extends SalesmanAggregateArgs> = {
        [P in keyof T & keyof AggregateSalesman]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSalesman[P]>
      : GetScalarType<T[P], AggregateSalesman[P]>
  }




  export type salesmanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: salesmanWhereInput
    orderBy?: salesmanOrderByWithAggregationInput | salesmanOrderByWithAggregationInput[]
    by: SalesmanScalarFieldEnum[] | SalesmanScalarFieldEnum
    having?: salesmanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SalesmanCountAggregateInputType | true
    _avg?: SalesmanAvgAggregateInputType
    _sum?: SalesmanSumAggregateInputType
    _min?: SalesmanMinAggregateInputType
    _max?: SalesmanMaxAggregateInputType
  }

  export type SalesmanGroupByOutputType = {
    ztime: Date | null
    zutime: Date | null
    zid: number
    xsalesmanid: string
    xshortname: string | null
    xfullname: string | null
    xemail: string | null
    xphone: string | null
    xmobile: string | null
    xnid: string | null
    xpassword: string | null
    xaddress1: string | null
    xaddress2: string | null
    xcity: string | null
    xstate: string | null
    xzip: string | null
    xcountry: string | null
    xtitle: string | null
    xstatus: number
    _count: SalesmanCountAggregateOutputType | null
    _avg: SalesmanAvgAggregateOutputType | null
    _sum: SalesmanSumAggregateOutputType | null
    _min: SalesmanMinAggregateOutputType | null
    _max: SalesmanMaxAggregateOutputType | null
  }

  type GetSalesmanGroupByPayload<T extends salesmanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SalesmanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SalesmanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SalesmanGroupByOutputType[P]>
            : GetScalarType<T[P], SalesmanGroupByOutputType[P]>
        }
      >
    >


  export type salesmanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xsalesmanid?: boolean
    xshortname?: boolean
    xfullname?: boolean
    xemail?: boolean
    xphone?: boolean
    xmobile?: boolean
    xnid?: boolean
    xpassword?: boolean
    xaddress1?: boolean
    xaddress2?: boolean
    xcity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }, ExtArgs["result"]["salesman"]>

  export type salesmanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xsalesmanid?: boolean
    xshortname?: boolean
    xfullname?: boolean
    xemail?: boolean
    xphone?: boolean
    xmobile?: boolean
    xnid?: boolean
    xpassword?: boolean
    xaddress1?: boolean
    xaddress2?: boolean
    xcity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }, ExtArgs["result"]["salesman"]>

  export type salesmanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xsalesmanid?: boolean
    xshortname?: boolean
    xfullname?: boolean
    xemail?: boolean
    xphone?: boolean
    xmobile?: boolean
    xnid?: boolean
    xpassword?: boolean
    xaddress1?: boolean
    xaddress2?: boolean
    xcity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }, ExtArgs["result"]["salesman"]>

  export type salesmanSelectScalar = {
    ztime?: boolean
    zutime?: boolean
    zid?: boolean
    xsalesmanid?: boolean
    xshortname?: boolean
    xfullname?: boolean
    xemail?: boolean
    xphone?: boolean
    xmobile?: boolean
    xnid?: boolean
    xpassword?: boolean
    xaddress1?: boolean
    xaddress2?: boolean
    xcity?: boolean
    xstate?: boolean
    xzip?: boolean
    xcountry?: boolean
    xtitle?: boolean
    xstatus?: boolean
  }

  export type salesmanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"ztime" | "zutime" | "zid" | "xsalesmanid" | "xshortname" | "xfullname" | "xemail" | "xphone" | "xmobile" | "xnid" | "xpassword" | "xaddress1" | "xaddress2" | "xcity" | "xstate" | "xzip" | "xcountry" | "xtitle" | "xstatus", ExtArgs["result"]["salesman"]>

  export type $salesmanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "salesman"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      ztime: Date | null
      zutime: Date | null
      zid: number
      xsalesmanid: string
      xshortname: string | null
      xfullname: string | null
      xemail: string | null
      xphone: string | null
      xmobile: string | null
      xnid: string | null
      xpassword: string | null
      xaddress1: string | null
      xaddress2: string | null
      xcity: string | null
      xstate: string | null
      xzip: string | null
      xcountry: string | null
      xtitle: string | null
      xstatus: number
    }, ExtArgs["result"]["salesman"]>
    composites: {}
  }

  type salesmanGetPayload<S extends boolean | null | undefined | salesmanDefaultArgs> = $Result.GetResult<Prisma.$salesmanPayload, S>

  type salesmanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<salesmanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SalesmanCountAggregateInputType | true
    }

  export interface salesmanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['salesman'], meta: { name: 'salesman' } }
    /**
     * Find zero or one Salesman that matches the filter.
     * @param {salesmanFindUniqueArgs} args - Arguments to find a Salesman
     * @example
     * // Get one Salesman
     * const salesman = await prisma.salesman.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends salesmanFindUniqueArgs>(args: SelectSubset<T, salesmanFindUniqueArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Salesman that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {salesmanFindUniqueOrThrowArgs} args - Arguments to find a Salesman
     * @example
     * // Get one Salesman
     * const salesman = await prisma.salesman.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends salesmanFindUniqueOrThrowArgs>(args: SelectSubset<T, salesmanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Salesman that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salesmanFindFirstArgs} args - Arguments to find a Salesman
     * @example
     * // Get one Salesman
     * const salesman = await prisma.salesman.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends salesmanFindFirstArgs>(args?: SelectSubset<T, salesmanFindFirstArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Salesman that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salesmanFindFirstOrThrowArgs} args - Arguments to find a Salesman
     * @example
     * // Get one Salesman
     * const salesman = await prisma.salesman.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends salesmanFindFirstOrThrowArgs>(args?: SelectSubset<T, salesmanFindFirstOrThrowArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Salesmen that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salesmanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Salesmen
     * const salesmen = await prisma.salesman.findMany()
     * 
     * // Get first 10 Salesmen
     * const salesmen = await prisma.salesman.findMany({ take: 10 })
     * 
     * // Only select the `ztime`
     * const salesmanWithZtimeOnly = await prisma.salesman.findMany({ select: { ztime: true } })
     * 
     */
    findMany<T extends salesmanFindManyArgs>(args?: SelectSubset<T, salesmanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Salesman.
     * @param {salesmanCreateArgs} args - Arguments to create a Salesman.
     * @example
     * // Create one Salesman
     * const Salesman = await prisma.salesman.create({
     *   data: {
     *     // ... data to create a Salesman
     *   }
     * })
     * 
     */
    create<T extends salesmanCreateArgs>(args: SelectSubset<T, salesmanCreateArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Salesmen.
     * @param {salesmanCreateManyArgs} args - Arguments to create many Salesmen.
     * @example
     * // Create many Salesmen
     * const salesman = await prisma.salesman.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends salesmanCreateManyArgs>(args?: SelectSubset<T, salesmanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Salesmen and returns the data saved in the database.
     * @param {salesmanCreateManyAndReturnArgs} args - Arguments to create many Salesmen.
     * @example
     * // Create many Salesmen
     * const salesman = await prisma.salesman.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Salesmen and only return the `ztime`
     * const salesmanWithZtimeOnly = await prisma.salesman.createManyAndReturn({
     *   select: { ztime: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends salesmanCreateManyAndReturnArgs>(args?: SelectSubset<T, salesmanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Salesman.
     * @param {salesmanDeleteArgs} args - Arguments to delete one Salesman.
     * @example
     * // Delete one Salesman
     * const Salesman = await prisma.salesman.delete({
     *   where: {
     *     // ... filter to delete one Salesman
     *   }
     * })
     * 
     */
    delete<T extends salesmanDeleteArgs>(args: SelectSubset<T, salesmanDeleteArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Salesman.
     * @param {salesmanUpdateArgs} args - Arguments to update one Salesman.
     * @example
     * // Update one Salesman
     * const salesman = await prisma.salesman.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends salesmanUpdateArgs>(args: SelectSubset<T, salesmanUpdateArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Salesmen.
     * @param {salesmanDeleteManyArgs} args - Arguments to filter Salesmen to delete.
     * @example
     * // Delete a few Salesmen
     * const { count } = await prisma.salesman.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends salesmanDeleteManyArgs>(args?: SelectSubset<T, salesmanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Salesmen.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salesmanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Salesmen
     * const salesman = await prisma.salesman.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends salesmanUpdateManyArgs>(args: SelectSubset<T, salesmanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Salesmen and returns the data updated in the database.
     * @param {salesmanUpdateManyAndReturnArgs} args - Arguments to update many Salesmen.
     * @example
     * // Update many Salesmen
     * const salesman = await prisma.salesman.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Salesmen and only return the `ztime`
     * const salesmanWithZtimeOnly = await prisma.salesman.updateManyAndReturn({
     *   select: { ztime: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends salesmanUpdateManyAndReturnArgs>(args: SelectSubset<T, salesmanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Salesman.
     * @param {salesmanUpsertArgs} args - Arguments to update or create a Salesman.
     * @example
     * // Update or create a Salesman
     * const salesman = await prisma.salesman.upsert({
     *   create: {
     *     // ... data to create a Salesman
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Salesman we want to update
     *   }
     * })
     */
    upsert<T extends salesmanUpsertArgs>(args: SelectSubset<T, salesmanUpsertArgs<ExtArgs>>): Prisma__salesmanClient<$Result.GetResult<Prisma.$salesmanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Salesmen.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salesmanCountArgs} args - Arguments to filter Salesmen to count.
     * @example
     * // Count the number of Salesmen
     * const count = await prisma.salesman.count({
     *   where: {
     *     // ... the filter for the Salesmen we want to count
     *   }
     * })
    **/
    count<T extends salesmanCountArgs>(
      args?: Subset<T, salesmanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SalesmanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Salesman.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SalesmanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SalesmanAggregateArgs>(args: Subset<T, SalesmanAggregateArgs>): Prisma.PrismaPromise<GetSalesmanAggregateType<T>>

    /**
     * Group by Salesman.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {salesmanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends salesmanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: salesmanGroupByArgs['orderBy'] }
        : { orderBy?: salesmanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, salesmanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSalesmanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the salesman model
   */
  readonly fields: salesmanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for salesman.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__salesmanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the salesman model
   */
  interface salesmanFieldRefs {
    readonly ztime: FieldRef<"salesman", 'DateTime'>
    readonly zutime: FieldRef<"salesman", 'DateTime'>
    readonly zid: FieldRef<"salesman", 'Int'>
    readonly xsalesmanid: FieldRef<"salesman", 'String'>
    readonly xshortname: FieldRef<"salesman", 'String'>
    readonly xfullname: FieldRef<"salesman", 'String'>
    readonly xemail: FieldRef<"salesman", 'String'>
    readonly xphone: FieldRef<"salesman", 'String'>
    readonly xmobile: FieldRef<"salesman", 'String'>
    readonly xnid: FieldRef<"salesman", 'String'>
    readonly xpassword: FieldRef<"salesman", 'String'>
    readonly xaddress1: FieldRef<"salesman", 'String'>
    readonly xaddress2: FieldRef<"salesman", 'String'>
    readonly xcity: FieldRef<"salesman", 'String'>
    readonly xstate: FieldRef<"salesman", 'String'>
    readonly xzip: FieldRef<"salesman", 'String'>
    readonly xcountry: FieldRef<"salesman", 'String'>
    readonly xtitle: FieldRef<"salesman", 'String'>
    readonly xstatus: FieldRef<"salesman", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * salesman findUnique
   */
  export type salesmanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * Filter, which salesman to fetch.
     */
    where: salesmanWhereUniqueInput
  }

  /**
   * salesman findUniqueOrThrow
   */
  export type salesmanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * Filter, which salesman to fetch.
     */
    where: salesmanWhereUniqueInput
  }

  /**
   * salesman findFirst
   */
  export type salesmanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * Filter, which salesman to fetch.
     */
    where?: salesmanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salesmen to fetch.
     */
    orderBy?: salesmanOrderByWithRelationInput | salesmanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for salesmen.
     */
    cursor?: salesmanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salesmen from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salesmen.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of salesmen.
     */
    distinct?: SalesmanScalarFieldEnum | SalesmanScalarFieldEnum[]
  }

  /**
   * salesman findFirstOrThrow
   */
  export type salesmanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * Filter, which salesman to fetch.
     */
    where?: salesmanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salesmen to fetch.
     */
    orderBy?: salesmanOrderByWithRelationInput | salesmanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for salesmen.
     */
    cursor?: salesmanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salesmen from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salesmen.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of salesmen.
     */
    distinct?: SalesmanScalarFieldEnum | SalesmanScalarFieldEnum[]
  }

  /**
   * salesman findMany
   */
  export type salesmanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * Filter, which salesmen to fetch.
     */
    where?: salesmanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of salesmen to fetch.
     */
    orderBy?: salesmanOrderByWithRelationInput | salesmanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing salesmen.
     */
    cursor?: salesmanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` salesmen from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` salesmen.
     */
    skip?: number
    distinct?: SalesmanScalarFieldEnum | SalesmanScalarFieldEnum[]
  }

  /**
   * salesman create
   */
  export type salesmanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * The data needed to create a salesman.
     */
    data: XOR<salesmanCreateInput, salesmanUncheckedCreateInput>
  }

  /**
   * salesman createMany
   */
  export type salesmanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many salesmen.
     */
    data: salesmanCreateManyInput | salesmanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * salesman createManyAndReturn
   */
  export type salesmanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * The data used to create many salesmen.
     */
    data: salesmanCreateManyInput | salesmanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * salesman update
   */
  export type salesmanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * The data needed to update a salesman.
     */
    data: XOR<salesmanUpdateInput, salesmanUncheckedUpdateInput>
    /**
     * Choose, which salesman to update.
     */
    where: salesmanWhereUniqueInput
  }

  /**
   * salesman updateMany
   */
  export type salesmanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update salesmen.
     */
    data: XOR<salesmanUpdateManyMutationInput, salesmanUncheckedUpdateManyInput>
    /**
     * Filter which salesmen to update
     */
    where?: salesmanWhereInput
    /**
     * Limit how many salesmen to update.
     */
    limit?: number
  }

  /**
   * salesman updateManyAndReturn
   */
  export type salesmanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * The data used to update salesmen.
     */
    data: XOR<salesmanUpdateManyMutationInput, salesmanUncheckedUpdateManyInput>
    /**
     * Filter which salesmen to update
     */
    where?: salesmanWhereInput
    /**
     * Limit how many salesmen to update.
     */
    limit?: number
  }

  /**
   * salesman upsert
   */
  export type salesmanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * The filter to search for the salesman to update in case it exists.
     */
    where: salesmanWhereUniqueInput
    /**
     * In case the salesman found by the `where` argument doesn't exist, create a new salesman with this data.
     */
    create: XOR<salesmanCreateInput, salesmanUncheckedCreateInput>
    /**
     * In case the salesman was found with the provided `where` argument, update it with this data.
     */
    update: XOR<salesmanUpdateInput, salesmanUncheckedUpdateInput>
  }

  /**
   * salesman delete
   */
  export type salesmanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
    /**
     * Filter which salesman to delete.
     */
    where: salesmanWhereUniqueInput
  }

  /**
   * salesman deleteMany
   */
  export type salesmanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which salesmen to delete
     */
    where?: salesmanWhereInput
    /**
     * Limit how many salesmen to delete.
     */
    limit?: number
  }

  /**
   * salesman without action
   */
  export type salesmanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the salesman
     */
    select?: salesmanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the salesman
     */
    omit?: salesmanOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const LeadsScalarFieldEnum: {
    ztime: 'ztime',
    zutime: 'zutime',
    zid: 'zid',
    xleadid: 'xleadid',
    xsalesmanid: 'xsalesmanid',
    xsalesmanname: 'xsalesmanname',
    xshopaddress: 'xshopaddress',
    xshopname: 'xshopname',
    xlatitude: 'xlatitude',
    xlangitude: 'xlangitude',
    xmobile: 'xmobile',
    xshopownername: 'xshopownername',
    xshopownernumber: 'xshopownernumber',
    xshopowneremail: 'xshopowneremail',
    xshopownercity: 'xshopownercity',
    xstate: 'xstate',
    xzip: 'xzip',
    xcountry: 'xcountry',
    xtitle: 'xtitle',
    xstatus: 'xstatus'
  };

  export type LeadsScalarFieldEnum = (typeof LeadsScalarFieldEnum)[keyof typeof LeadsScalarFieldEnum]


  export const SalesmanScalarFieldEnum: {
    ztime: 'ztime',
    zutime: 'zutime',
    zid: 'zid',
    xsalesmanid: 'xsalesmanid',
    xshortname: 'xshortname',
    xfullname: 'xfullname',
    xemail: 'xemail',
    xphone: 'xphone',
    xmobile: 'xmobile',
    xnid: 'xnid',
    xpassword: 'xpassword',
    xaddress1: 'xaddress1',
    xaddress2: 'xaddress2',
    xcity: 'xcity',
    xstate: 'xstate',
    xzip: 'xzip',
    xcountry: 'xcountry',
    xtitle: 'xtitle',
    xstatus: 'xstatus'
  };

  export type SalesmanScalarFieldEnum = (typeof SalesmanScalarFieldEnum)[keyof typeof SalesmanScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type leadsWhereInput = {
    AND?: leadsWhereInput | leadsWhereInput[]
    OR?: leadsWhereInput[]
    NOT?: leadsWhereInput | leadsWhereInput[]
    ztime?: DateTimeNullableFilter<"leads"> | Date | string | null
    zutime?: DateTimeNullableFilter<"leads"> | Date | string | null
    zid?: IntFilter<"leads"> | number
    xleadid?: IntFilter<"leads"> | number
    xsalesmanid?: StringFilter<"leads"> | string
    xsalesmanname?: StringNullableFilter<"leads"> | string | null
    xshopaddress?: StringNullableFilter<"leads"> | string | null
    xshopname?: StringNullableFilter<"leads"> | string | null
    xlatitude?: StringNullableFilter<"leads"> | string | null
    xlangitude?: StringNullableFilter<"leads"> | string | null
    xmobile?: StringNullableFilter<"leads"> | string | null
    xshopownername?: StringNullableFilter<"leads"> | string | null
    xshopownernumber?: StringNullableFilter<"leads"> | string | null
    xshopowneremail?: StringNullableFilter<"leads"> | string | null
    xshopownercity?: StringNullableFilter<"leads"> | string | null
    xstate?: StringNullableFilter<"leads"> | string | null
    xzip?: StringNullableFilter<"leads"> | string | null
    xcountry?: StringNullableFilter<"leads"> | string | null
    xtitle?: StringNullableFilter<"leads"> | string | null
    xstatus?: IntFilter<"leads"> | number
  }

  export type leadsOrderByWithRelationInput = {
    ztime?: SortOrderInput | SortOrder
    zutime?: SortOrderInput | SortOrder
    zid?: SortOrder
    xleadid?: SortOrder
    xsalesmanid?: SortOrder
    xsalesmanname?: SortOrderInput | SortOrder
    xshopaddress?: SortOrderInput | SortOrder
    xshopname?: SortOrderInput | SortOrder
    xlatitude?: SortOrderInput | SortOrder
    xlangitude?: SortOrderInput | SortOrder
    xmobile?: SortOrderInput | SortOrder
    xshopownername?: SortOrderInput | SortOrder
    xshopownernumber?: SortOrderInput | SortOrder
    xshopowneremail?: SortOrderInput | SortOrder
    xshopownercity?: SortOrderInput | SortOrder
    xstate?: SortOrderInput | SortOrder
    xzip?: SortOrderInput | SortOrder
    xcountry?: SortOrderInput | SortOrder
    xtitle?: SortOrderInput | SortOrder
    xstatus?: SortOrder
  }

  export type leadsWhereUniqueInput = Prisma.AtLeast<{
    xleadid?: number
    AND?: leadsWhereInput | leadsWhereInput[]
    OR?: leadsWhereInput[]
    NOT?: leadsWhereInput | leadsWhereInput[]
    ztime?: DateTimeNullableFilter<"leads"> | Date | string | null
    zutime?: DateTimeNullableFilter<"leads"> | Date | string | null
    zid?: IntFilter<"leads"> | number
    xsalesmanid?: StringFilter<"leads"> | string
    xsalesmanname?: StringNullableFilter<"leads"> | string | null
    xshopaddress?: StringNullableFilter<"leads"> | string | null
    xshopname?: StringNullableFilter<"leads"> | string | null
    xlatitude?: StringNullableFilter<"leads"> | string | null
    xlangitude?: StringNullableFilter<"leads"> | string | null
    xmobile?: StringNullableFilter<"leads"> | string | null
    xshopownername?: StringNullableFilter<"leads"> | string | null
    xshopownernumber?: StringNullableFilter<"leads"> | string | null
    xshopowneremail?: StringNullableFilter<"leads"> | string | null
    xshopownercity?: StringNullableFilter<"leads"> | string | null
    xstate?: StringNullableFilter<"leads"> | string | null
    xzip?: StringNullableFilter<"leads"> | string | null
    xcountry?: StringNullableFilter<"leads"> | string | null
    xtitle?: StringNullableFilter<"leads"> | string | null
    xstatus?: IntFilter<"leads"> | number
  }, "xleadid">

  export type leadsOrderByWithAggregationInput = {
    ztime?: SortOrderInput | SortOrder
    zutime?: SortOrderInput | SortOrder
    zid?: SortOrder
    xleadid?: SortOrder
    xsalesmanid?: SortOrder
    xsalesmanname?: SortOrderInput | SortOrder
    xshopaddress?: SortOrderInput | SortOrder
    xshopname?: SortOrderInput | SortOrder
    xlatitude?: SortOrderInput | SortOrder
    xlangitude?: SortOrderInput | SortOrder
    xmobile?: SortOrderInput | SortOrder
    xshopownername?: SortOrderInput | SortOrder
    xshopownernumber?: SortOrderInput | SortOrder
    xshopowneremail?: SortOrderInput | SortOrder
    xshopownercity?: SortOrderInput | SortOrder
    xstate?: SortOrderInput | SortOrder
    xzip?: SortOrderInput | SortOrder
    xcountry?: SortOrderInput | SortOrder
    xtitle?: SortOrderInput | SortOrder
    xstatus?: SortOrder
    _count?: leadsCountOrderByAggregateInput
    _avg?: leadsAvgOrderByAggregateInput
    _max?: leadsMaxOrderByAggregateInput
    _min?: leadsMinOrderByAggregateInput
    _sum?: leadsSumOrderByAggregateInput
  }

  export type leadsScalarWhereWithAggregatesInput = {
    AND?: leadsScalarWhereWithAggregatesInput | leadsScalarWhereWithAggregatesInput[]
    OR?: leadsScalarWhereWithAggregatesInput[]
    NOT?: leadsScalarWhereWithAggregatesInput | leadsScalarWhereWithAggregatesInput[]
    ztime?: DateTimeNullableWithAggregatesFilter<"leads"> | Date | string | null
    zutime?: DateTimeNullableWithAggregatesFilter<"leads"> | Date | string | null
    zid?: IntWithAggregatesFilter<"leads"> | number
    xleadid?: IntWithAggregatesFilter<"leads"> | number
    xsalesmanid?: StringWithAggregatesFilter<"leads"> | string
    xsalesmanname?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xshopaddress?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xshopname?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xlatitude?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xlangitude?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xmobile?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xshopownername?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xshopownernumber?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xshopowneremail?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xshopownercity?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xstate?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xzip?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xcountry?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xtitle?: StringNullableWithAggregatesFilter<"leads"> | string | null
    xstatus?: IntWithAggregatesFilter<"leads"> | number
  }

  export type salesmanWhereInput = {
    AND?: salesmanWhereInput | salesmanWhereInput[]
    OR?: salesmanWhereInput[]
    NOT?: salesmanWhereInput | salesmanWhereInput[]
    ztime?: DateTimeNullableFilter<"salesman"> | Date | string | null
    zutime?: DateTimeNullableFilter<"salesman"> | Date | string | null
    zid?: IntFilter<"salesman"> | number
    xsalesmanid?: StringFilter<"salesman"> | string
    xshortname?: StringNullableFilter<"salesman"> | string | null
    xfullname?: StringNullableFilter<"salesman"> | string | null
    xemail?: StringNullableFilter<"salesman"> | string | null
    xphone?: StringNullableFilter<"salesman"> | string | null
    xmobile?: StringNullableFilter<"salesman"> | string | null
    xnid?: StringNullableFilter<"salesman"> | string | null
    xpassword?: StringNullableFilter<"salesman"> | string | null
    xaddress1?: StringNullableFilter<"salesman"> | string | null
    xaddress2?: StringNullableFilter<"salesman"> | string | null
    xcity?: StringNullableFilter<"salesman"> | string | null
    xstate?: StringNullableFilter<"salesman"> | string | null
    xzip?: StringNullableFilter<"salesman"> | string | null
    xcountry?: StringNullableFilter<"salesman"> | string | null
    xtitle?: StringNullableFilter<"salesman"> | string | null
    xstatus?: IntFilter<"salesman"> | number
  }

  export type salesmanOrderByWithRelationInput = {
    ztime?: SortOrderInput | SortOrder
    zutime?: SortOrderInput | SortOrder
    zid?: SortOrder
    xsalesmanid?: SortOrder
    xshortname?: SortOrderInput | SortOrder
    xfullname?: SortOrderInput | SortOrder
    xemail?: SortOrderInput | SortOrder
    xphone?: SortOrderInput | SortOrder
    xmobile?: SortOrderInput | SortOrder
    xnid?: SortOrderInput | SortOrder
    xpassword?: SortOrderInput | SortOrder
    xaddress1?: SortOrderInput | SortOrder
    xaddress2?: SortOrderInput | SortOrder
    xcity?: SortOrderInput | SortOrder
    xstate?: SortOrderInput | SortOrder
    xzip?: SortOrderInput | SortOrder
    xcountry?: SortOrderInput | SortOrder
    xtitle?: SortOrderInput | SortOrder
    xstatus?: SortOrder
  }

  export type salesmanWhereUniqueInput = Prisma.AtLeast<{
    xsalesmanid?: string
    AND?: salesmanWhereInput | salesmanWhereInput[]
    OR?: salesmanWhereInput[]
    NOT?: salesmanWhereInput | salesmanWhereInput[]
    ztime?: DateTimeNullableFilter<"salesman"> | Date | string | null
    zutime?: DateTimeNullableFilter<"salesman"> | Date | string | null
    zid?: IntFilter<"salesman"> | number
    xshortname?: StringNullableFilter<"salesman"> | string | null
    xfullname?: StringNullableFilter<"salesman"> | string | null
    xemail?: StringNullableFilter<"salesman"> | string | null
    xphone?: StringNullableFilter<"salesman"> | string | null
    xmobile?: StringNullableFilter<"salesman"> | string | null
    xnid?: StringNullableFilter<"salesman"> | string | null
    xpassword?: StringNullableFilter<"salesman"> | string | null
    xaddress1?: StringNullableFilter<"salesman"> | string | null
    xaddress2?: StringNullableFilter<"salesman"> | string | null
    xcity?: StringNullableFilter<"salesman"> | string | null
    xstate?: StringNullableFilter<"salesman"> | string | null
    xzip?: StringNullableFilter<"salesman"> | string | null
    xcountry?: StringNullableFilter<"salesman"> | string | null
    xtitle?: StringNullableFilter<"salesman"> | string | null
    xstatus?: IntFilter<"salesman"> | number
  }, "xsalesmanid">

  export type salesmanOrderByWithAggregationInput = {
    ztime?: SortOrderInput | SortOrder
    zutime?: SortOrderInput | SortOrder
    zid?: SortOrder
    xsalesmanid?: SortOrder
    xshortname?: SortOrderInput | SortOrder
    xfullname?: SortOrderInput | SortOrder
    xemail?: SortOrderInput | SortOrder
    xphone?: SortOrderInput | SortOrder
    xmobile?: SortOrderInput | SortOrder
    xnid?: SortOrderInput | SortOrder
    xpassword?: SortOrderInput | SortOrder
    xaddress1?: SortOrderInput | SortOrder
    xaddress2?: SortOrderInput | SortOrder
    xcity?: SortOrderInput | SortOrder
    xstate?: SortOrderInput | SortOrder
    xzip?: SortOrderInput | SortOrder
    xcountry?: SortOrderInput | SortOrder
    xtitle?: SortOrderInput | SortOrder
    xstatus?: SortOrder
    _count?: salesmanCountOrderByAggregateInput
    _avg?: salesmanAvgOrderByAggregateInput
    _max?: salesmanMaxOrderByAggregateInput
    _min?: salesmanMinOrderByAggregateInput
    _sum?: salesmanSumOrderByAggregateInput
  }

  export type salesmanScalarWhereWithAggregatesInput = {
    AND?: salesmanScalarWhereWithAggregatesInput | salesmanScalarWhereWithAggregatesInput[]
    OR?: salesmanScalarWhereWithAggregatesInput[]
    NOT?: salesmanScalarWhereWithAggregatesInput | salesmanScalarWhereWithAggregatesInput[]
    ztime?: DateTimeNullableWithAggregatesFilter<"salesman"> | Date | string | null
    zutime?: DateTimeNullableWithAggregatesFilter<"salesman"> | Date | string | null
    zid?: IntWithAggregatesFilter<"salesman"> | number
    xsalesmanid?: StringWithAggregatesFilter<"salesman"> | string
    xshortname?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xfullname?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xemail?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xphone?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xmobile?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xnid?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xpassword?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xaddress1?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xaddress2?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xcity?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xstate?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xzip?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xcountry?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xtitle?: StringNullableWithAggregatesFilter<"salesman"> | string | null
    xstatus?: IntWithAggregatesFilter<"salesman"> | number
  }

  export type leadsCreateInput = {
    ztime?: Date | string | null
    zutime?: Date | string | null
    zid: number
    xsalesmanid: string
    xsalesmanname?: string | null
    xshopaddress?: string | null
    xshopname?: string | null
    xlatitude?: string | null
    xlangitude?: string | null
    xmobile?: string | null
    xshopownername?: string | null
    xshopownernumber?: string | null
    xshopowneremail?: string | null
    xshopownercity?: string | null
    xstate?: string | null
    xzip?: string | null
    xcountry?: string | null
    xtitle?: string | null
    xstatus: number
  }

  export type leadsUncheckedCreateInput = {
    ztime?: Date | string | null
    zutime?: Date | string | null
    zid: number
    xleadid?: number
    xsalesmanid: string
    xsalesmanname?: string | null
    xshopaddress?: string | null
    xshopname?: string | null
    xlatitude?: string | null
    xlangitude?: string | null
    xmobile?: string | null
    xshopownername?: string | null
    xshopownernumber?: string | null
    xshopowneremail?: string | null
    xshopownercity?: string | null
    xstate?: string | null
    xzip?: string | null
    xcountry?: string | null
    xtitle?: string | null
    xstatus: number
  }

  export type leadsUpdateInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xsalesmanname?: NullableStringFieldUpdateOperationsInput | string | null
    xshopaddress?: NullableStringFieldUpdateOperationsInput | string | null
    xshopname?: NullableStringFieldUpdateOperationsInput | string | null
    xlatitude?: NullableStringFieldUpdateOperationsInput | string | null
    xlangitude?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownername?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownernumber?: NullableStringFieldUpdateOperationsInput | string | null
    xshopowneremail?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownercity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type leadsUncheckedUpdateInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xleadid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xsalesmanname?: NullableStringFieldUpdateOperationsInput | string | null
    xshopaddress?: NullableStringFieldUpdateOperationsInput | string | null
    xshopname?: NullableStringFieldUpdateOperationsInput | string | null
    xlatitude?: NullableStringFieldUpdateOperationsInput | string | null
    xlangitude?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownername?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownernumber?: NullableStringFieldUpdateOperationsInput | string | null
    xshopowneremail?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownercity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type leadsCreateManyInput = {
    ztime?: Date | string | null
    zutime?: Date | string | null
    zid: number
    xleadid?: number
    xsalesmanid: string
    xsalesmanname?: string | null
    xshopaddress?: string | null
    xshopname?: string | null
    xlatitude?: string | null
    xlangitude?: string | null
    xmobile?: string | null
    xshopownername?: string | null
    xshopownernumber?: string | null
    xshopowneremail?: string | null
    xshopownercity?: string | null
    xstate?: string | null
    xzip?: string | null
    xcountry?: string | null
    xtitle?: string | null
    xstatus: number
  }

  export type leadsUpdateManyMutationInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xsalesmanname?: NullableStringFieldUpdateOperationsInput | string | null
    xshopaddress?: NullableStringFieldUpdateOperationsInput | string | null
    xshopname?: NullableStringFieldUpdateOperationsInput | string | null
    xlatitude?: NullableStringFieldUpdateOperationsInput | string | null
    xlangitude?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownername?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownernumber?: NullableStringFieldUpdateOperationsInput | string | null
    xshopowneremail?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownercity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type leadsUncheckedUpdateManyInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xleadid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xsalesmanname?: NullableStringFieldUpdateOperationsInput | string | null
    xshopaddress?: NullableStringFieldUpdateOperationsInput | string | null
    xshopname?: NullableStringFieldUpdateOperationsInput | string | null
    xlatitude?: NullableStringFieldUpdateOperationsInput | string | null
    xlangitude?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownername?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownernumber?: NullableStringFieldUpdateOperationsInput | string | null
    xshopowneremail?: NullableStringFieldUpdateOperationsInput | string | null
    xshopownercity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type salesmanCreateInput = {
    ztime?: Date | string | null
    zutime?: Date | string | null
    zid: number
    xsalesmanid: string
    xshortname?: string | null
    xfullname?: string | null
    xemail?: string | null
    xphone?: string | null
    xmobile?: string | null
    xnid?: string | null
    xpassword?: string | null
    xaddress1?: string | null
    xaddress2?: string | null
    xcity?: string | null
    xstate?: string | null
    xzip?: string | null
    xcountry?: string | null
    xtitle?: string | null
    xstatus: number
  }

  export type salesmanUncheckedCreateInput = {
    ztime?: Date | string | null
    zutime?: Date | string | null
    zid: number
    xsalesmanid: string
    xshortname?: string | null
    xfullname?: string | null
    xemail?: string | null
    xphone?: string | null
    xmobile?: string | null
    xnid?: string | null
    xpassword?: string | null
    xaddress1?: string | null
    xaddress2?: string | null
    xcity?: string | null
    xstate?: string | null
    xzip?: string | null
    xcountry?: string | null
    xtitle?: string | null
    xstatus: number
  }

  export type salesmanUpdateInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xshortname?: NullableStringFieldUpdateOperationsInput | string | null
    xfullname?: NullableStringFieldUpdateOperationsInput | string | null
    xemail?: NullableStringFieldUpdateOperationsInput | string | null
    xphone?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xnid?: NullableStringFieldUpdateOperationsInput | string | null
    xpassword?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress1?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress2?: NullableStringFieldUpdateOperationsInput | string | null
    xcity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type salesmanUncheckedUpdateInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xshortname?: NullableStringFieldUpdateOperationsInput | string | null
    xfullname?: NullableStringFieldUpdateOperationsInput | string | null
    xemail?: NullableStringFieldUpdateOperationsInput | string | null
    xphone?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xnid?: NullableStringFieldUpdateOperationsInput | string | null
    xpassword?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress1?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress2?: NullableStringFieldUpdateOperationsInput | string | null
    xcity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type salesmanCreateManyInput = {
    ztime?: Date | string | null
    zutime?: Date | string | null
    zid: number
    xsalesmanid: string
    xshortname?: string | null
    xfullname?: string | null
    xemail?: string | null
    xphone?: string | null
    xmobile?: string | null
    xnid?: string | null
    xpassword?: string | null
    xaddress1?: string | null
    xaddress2?: string | null
    xcity?: string | null
    xstate?: string | null
    xzip?: string | null
    xcountry?: string | null
    xtitle?: string | null
    xstatus: number
  }

  export type salesmanUpdateManyMutationInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xshortname?: NullableStringFieldUpdateOperationsInput | string | null
    xfullname?: NullableStringFieldUpdateOperationsInput | string | null
    xemail?: NullableStringFieldUpdateOperationsInput | string | null
    xphone?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xnid?: NullableStringFieldUpdateOperationsInput | string | null
    xpassword?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress1?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress2?: NullableStringFieldUpdateOperationsInput | string | null
    xcity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type salesmanUncheckedUpdateManyInput = {
    ztime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zutime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    zid?: IntFieldUpdateOperationsInput | number
    xsalesmanid?: StringFieldUpdateOperationsInput | string
    xshortname?: NullableStringFieldUpdateOperationsInput | string | null
    xfullname?: NullableStringFieldUpdateOperationsInput | string | null
    xemail?: NullableStringFieldUpdateOperationsInput | string | null
    xphone?: NullableStringFieldUpdateOperationsInput | string | null
    xmobile?: NullableStringFieldUpdateOperationsInput | string | null
    xnid?: NullableStringFieldUpdateOperationsInput | string | null
    xpassword?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress1?: NullableStringFieldUpdateOperationsInput | string | null
    xaddress2?: NullableStringFieldUpdateOperationsInput | string | null
    xcity?: NullableStringFieldUpdateOperationsInput | string | null
    xstate?: NullableStringFieldUpdateOperationsInput | string | null
    xzip?: NullableStringFieldUpdateOperationsInput | string | null
    xcountry?: NullableStringFieldUpdateOperationsInput | string | null
    xtitle?: NullableStringFieldUpdateOperationsInput | string | null
    xstatus?: IntFieldUpdateOperationsInput | number
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type leadsCountOrderByAggregateInput = {
    ztime?: SortOrder
    zutime?: SortOrder
    zid?: SortOrder
    xleadid?: SortOrder
    xsalesmanid?: SortOrder
    xsalesmanname?: SortOrder
    xshopaddress?: SortOrder
    xshopname?: SortOrder
    xlatitude?: SortOrder
    xlangitude?: SortOrder
    xmobile?: SortOrder
    xshopownername?: SortOrder
    xshopownernumber?: SortOrder
    xshopowneremail?: SortOrder
    xshopownercity?: SortOrder
    xstate?: SortOrder
    xzip?: SortOrder
    xcountry?: SortOrder
    xtitle?: SortOrder
    xstatus?: SortOrder
  }

  export type leadsAvgOrderByAggregateInput = {
    zid?: SortOrder
    xleadid?: SortOrder
    xstatus?: SortOrder
  }

  export type leadsMaxOrderByAggregateInput = {
    ztime?: SortOrder
    zutime?: SortOrder
    zid?: SortOrder
    xleadid?: SortOrder
    xsalesmanid?: SortOrder
    xsalesmanname?: SortOrder
    xshopaddress?: SortOrder
    xshopname?: SortOrder
    xlatitude?: SortOrder
    xlangitude?: SortOrder
    xmobile?: SortOrder
    xshopownername?: SortOrder
    xshopownernumber?: SortOrder
    xshopowneremail?: SortOrder
    xshopownercity?: SortOrder
    xstate?: SortOrder
    xzip?: SortOrder
    xcountry?: SortOrder
    xtitle?: SortOrder
    xstatus?: SortOrder
  }

  export type leadsMinOrderByAggregateInput = {
    ztime?: SortOrder
    zutime?: SortOrder
    zid?: SortOrder
    xleadid?: SortOrder
    xsalesmanid?: SortOrder
    xsalesmanname?: SortOrder
    xshopaddress?: SortOrder
    xshopname?: SortOrder
    xlatitude?: SortOrder
    xlangitude?: SortOrder
    xmobile?: SortOrder
    xshopownername?: SortOrder
    xshopownernumber?: SortOrder
    xshopowneremail?: SortOrder
    xshopownercity?: SortOrder
    xstate?: SortOrder
    xzip?: SortOrder
    xcountry?: SortOrder
    xtitle?: SortOrder
    xstatus?: SortOrder
  }

  export type leadsSumOrderByAggregateInput = {
    zid?: SortOrder
    xleadid?: SortOrder
    xstatus?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type salesmanCountOrderByAggregateInput = {
    ztime?: SortOrder
    zutime?: SortOrder
    zid?: SortOrder
    xsalesmanid?: SortOrder
    xshortname?: SortOrder
    xfullname?: SortOrder
    xemail?: SortOrder
    xphone?: SortOrder
    xmobile?: SortOrder
    xnid?: SortOrder
    xpassword?: SortOrder
    xaddress1?: SortOrder
    xaddress2?: SortOrder
    xcity?: SortOrder
    xstate?: SortOrder
    xzip?: SortOrder
    xcountry?: SortOrder
    xtitle?: SortOrder
    xstatus?: SortOrder
  }

  export type salesmanAvgOrderByAggregateInput = {
    zid?: SortOrder
    xstatus?: SortOrder
  }

  export type salesmanMaxOrderByAggregateInput = {
    ztime?: SortOrder
    zutime?: SortOrder
    zid?: SortOrder
    xsalesmanid?: SortOrder
    xshortname?: SortOrder
    xfullname?: SortOrder
    xemail?: SortOrder
    xphone?: SortOrder
    xmobile?: SortOrder
    xnid?: SortOrder
    xpassword?: SortOrder
    xaddress1?: SortOrder
    xaddress2?: SortOrder
    xcity?: SortOrder
    xstate?: SortOrder
    xzip?: SortOrder
    xcountry?: SortOrder
    xtitle?: SortOrder
    xstatus?: SortOrder
  }

  export type salesmanMinOrderByAggregateInput = {
    ztime?: SortOrder
    zutime?: SortOrder
    zid?: SortOrder
    xsalesmanid?: SortOrder
    xshortname?: SortOrder
    xfullname?: SortOrder
    xemail?: SortOrder
    xphone?: SortOrder
    xmobile?: SortOrder
    xnid?: SortOrder
    xpassword?: SortOrder
    xaddress1?: SortOrder
    xaddress2?: SortOrder
    xcity?: SortOrder
    xstate?: SortOrder
    xzip?: SortOrder
    xcountry?: SortOrder
    xtitle?: SortOrder
    xstatus?: SortOrder
  }

  export type salesmanSumOrderByAggregateInput = {
    zid?: SortOrder
    xstatus?: SortOrder
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}