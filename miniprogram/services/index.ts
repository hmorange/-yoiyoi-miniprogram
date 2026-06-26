// services/index.ts —— 工厂：按 DATA_SOURCE 绑定 mock 或 remote
// 页面只 import { services } 使用，永远不直接碰 storage / request。
import { DATA_SOURCE } from '../config/index'
import { mockServices } from '../mock/index'
import { remoteServices } from '../remote/index'
import type { Services } from './interfaces'

export const services: Services =
  DATA_SOURCE === 'remote' ? remoteServices : mockServices

export type { Services } from './interfaces'
// 注意：不要在此 `export * from './types'`。
// types.ts 全是 interface（纯类型），微信 TS 编译器按文件单独编译，
// 运行时 re-export 一个只含类型的模块会导致 "module is not defined" 错误。
// 页面如需类型，用 `import type { ... } from '../../services/types'`（编译期擦除）。

