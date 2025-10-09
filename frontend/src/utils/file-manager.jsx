export const Type = {
  FILE: 0,
  DIRECTORY: 1,
  DUMMY: 2
}

/**
 * 构建文件树
 * @param {Array} data - fetch获取的结果
 */
export function buildFileTree(data) {
  const dirs = data.filter(x => x.type === "dir")
  const files = data.filter(x => x.type === "file")
  const cache = new Map()

  // 待构建的根目录
  let rootDir = {
    id: "root",
    name: "root",
    parentId: undefined,
    type: Type.DIRECTORY,
    path: "",
    depth: 0,
    dirs: [],
    files: []
  }

  // 将<id，目录对象>存入map
  dirs.forEach(item => {
    const parentPath = item.path.split("/").slice(0, -1).join("/")
    let dir = {
      id: item.path,
      name: item.name,
      path: item.path,
      parentId:
        item.path.split("/").length === 2
          ? "0"
          : dirs.find(x => x.path === parentPath)?.path,
      type: Type.DIRECTORY,
      depth: 0,
      dirs: [],
      files: []
    }

    cache.set(dir.id, dir)
  })

  // 将<id，文件对象>存入map
  files.forEach(item => {
    const parentPath = item.path.split("/").slice(0, -1).join("/")
    let file = {
      id: item.path,
      name: item.name,
      path: item.path,
      parentId:
        item.path.split("/").length === 2
          ? "0"
          : dirs.find(x => x.path === parentPath)?.path,
      type: Type.FILE,
      depth: 0
    }

    cache.set(file.id, file)
  })

  // 开始遍历构建文件树
  cache.forEach(value => {
    // '0'表示文件或目录位于根目录
    if (value.parentId === "0") {
      if (value.type === Type.DIRECTORY) rootDir.dirs.push(value)
      else rootDir.files.push(value)
    } else {
      const parentDir = cache.get(value.parentId)
      if (!parentDir) return
      if (value.type === Type.DIRECTORY) parentDir.dirs.push(value)
      else parentDir.files.push(value)
    }
  })

  // 获取文件深度
  getDepth(rootDir, 0)

  return rootDir
}

/**
 * 获取文件深度
 * @param {Object} rootDir 根目录
 * @param {number} curDepth 当前深度
 */
function getDepth(rootDir, curDepth) {
  rootDir.files.forEach(file => {
    file.depth = curDepth + 1
  })
  rootDir.dirs.forEach(dir => {
    dir.depth = curDepth + 1
    getDepth(dir, curDepth + 1)
  })
}

/**
 * 根据文件名查找文件
 * @param {Object} rootDir 根目录
 * @param {string} filename 文件名
 * @returns {Object|undefined} 匹配的文件
 */
export function findFileByName(rootDir, filename) {
  let targetFile

  function findFile(dir, filename) {
    dir.files.forEach(file => {
      if (file.name === filename) {
        targetFile = file
        return
      }
    })
    dir.dirs.forEach(subDir => {
      findFile(subDir, filename)
    })
  }

  findFile(rootDir, filename)
  return targetFile
}

/**
 * 目录排序
 */
export function sortDir(l, r) {
  return l.name.localeCompare(r.name)
}

/**
 * 文件排序
 */
export function sortFile(l, r) {
  return l.name.localeCompare(r.name)
}
