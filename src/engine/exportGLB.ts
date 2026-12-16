import type { Scene } from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { freezeHighlights } from './Selectable'

let sceneRef: Scene | null = null

export function registerScene(scene: Scene | null) {
  sceneRef = scene
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/**
 * Export one part (or the whole model) as binary glTF (.glb) for Blender, other engines, or
 * static loading with useGLTF. Instanced meshes are written with EXT_mesh_gpu_instancing.
 * The cutaway is a runtime effect and is not baked in.
 */
export async function exportGLB(part: { id: string; name: string } | null, modelName: string): Promise<string> {
  if (!sceneRef) throw new Error('Scene is not ready yet')
  const root = sceneRef.getObjectByName(part ? `part:${part.id}` : 'model-root')
  if (!root) throw new Error(`Could not find ${part?.name ?? modelName} in the scene`)

  freezeHighlights(true)
  try {
    const result = await new GLTFExporter().parseAsync(root, { binary: true, onlyVisible: true })
    const fileName = `${slug(part ? `${modelName} ${part.name}` : modelName)}.glb`
    const blob = new Blob([result as ArrayBuffer], { type: 'model/gltf-binary' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    return fileName
  } finally {
    freezeHighlights(false)
  }
}
