import React, { useState } from 'react'
import { sortDir, sortFile } from "../../utils/file-manager"
import { getIcon } from "./icon"

export const FileTree = (props) => {
  return <SubTree directory={props.rootDir} {...props} />
}

const SubTree = (props) => {
  return (
    <div>
      {props.directory.dirs
        .sort(sortDir)
        .map(dir => (
          <React.Fragment key={dir.id}>
            <DirDiv
              directory={dir}
              selectedFile={props.selectedFile}
              onSelect={props.onSelect}
            />
          </React.Fragment>
        ))
      }

      {props.directory.files
        .sort(sortFile)
        .map(file => (
          <React.Fragment key={file.id}>
            <FileDiv
              file={file}
              selectedFile={props.selectedFile}
              onClick={() => props.onSelect(file)}
            />
          </React.Fragment>
        ))
      }
    </div>
  )
}

const FileDiv = ({ file, icon, selectedFile, onClick }) => {
  const isSelected = selectedFile && selectedFile.id === file.id
  const depth = file.depth || 0
  const paddingLeft = depth * 16 + 8
  return (
    <div
      onClick={onClick}
      style={{ paddingLeft: `${paddingLeft}px` }}
      className={`flex items-center py-2 transition-colors duration-150 
        ${isSelected ? "bg-white/10 text-white" : "hover:bg-white/5 cursor-pointer text-gray-300"}`}
    >
      <FileIcon
        name={icon}
        extension={file.name.split('.').pop() || ""}
      />
      <span className="ml-1 text-sm text-gray-200 truncate">{file.name}</span>
    </div>
  )
}

const DirDiv = ({ directory, selectedFile, onSelect }) => {
  let defaultOpen = false
  if (selectedFile)
    defaultOpen = isChildSelected(directory, selectedFile)

  const [open, setOpen] = useState(defaultOpen)

  return (
    <>
      <FileDiv
        file={directory}
        icon={open ? "openDirectory" : "closedDirectory"}
        selectedFile={selectedFile}
        onClick={() => {
          if (!open) onSelect(directory)
          setOpen(!open)
        }}
      />
      {open && (
        <SubTree
          directory={directory}
          selectedFile={selectedFile}
          onSelect={onSelect}
        />
      )}
    </>
  )
}

const isChildSelected = (directory, selectedFile) => {
  let res = false

  function isChild(dir, file) {
    if (selectedFile.parentId === dir.id) {
      res = true
      return
    }
    if (selectedFile.parentId === '0') {
      res = false
      return
    }
    dir.dirs.forEach((item) => {
      isChild(item, file)
    })
  }

  isChild(directory, selectedFile)
  return res
}

const FileIcon = ({ extension, name }) => {
  const icon = getIcon(extension || "", name || "")
  return (
    <span className="flex w-5 h-5 justify-center items-center mr-2 flex-shrink-0">
      {icon}
    </span>
  )
}
