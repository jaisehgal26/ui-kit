import { Icon } from '@/components/icons'
import { Dialog, More, PageHead, Photo, Section } from '@/components/parts'
import { products } from '@/data/products'
import { files, folders } from '@/data/store'
import { slug } from '@/lib/format'

export const metadata = { title: 'Files' }

export default function Files() {
  return (
    <>
      <PageHead title="Files" text="18.4 of 50 GB used.">
        <button className="btn primary" command="show-modal" commandfor="upload"><Icon name="upload" />Upload</button>
      </PageHead>
      <Section title="Folders">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {folders.map(([name, count]) => (
            <li className="flex items-center gap-3 rounded-box bg-page p-4" key={name}>
              <Icon name="folder" className="size-5 text-primary-text" />
              <div className="min-w-0"><p className="truncate font-medium">{name}</p><p className="text-sm text-muted">{count} files</p></div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Latest photos">
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {products.slice(0, 5).map((product) => <li key={product.id}><Photo product={product} className="aspect-square w-full rounded-box" /><p className="mt-1.5 truncate text-sm text-muted">{product.id}.svg</p></li>)}
        </ul>
      </Section>
      <Section title="Documents">
        <div className="-mx-5 relative overflow-x-auto">
          <table className="table">
            <thead><tr><th aria-sort="none"><button className="sort">Name</button></th><th className="max-sm:hidden">Size</th><th className="max-md:hidden">Added by</th><th className="max-md:hidden">Changed</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {files.map(([name, kind, size, by, changed]) => (
                <tr key={name}>
                  <td><span className="flex items-center gap-3"><Icon name="file" className="size-4 shrink-0 text-muted" /><span className="font-medium">{name}</span><span className="badge xs max-sm:hidden">{kind}</span></span></td>
                  <td className="text-muted tabular-nums max-sm:hidden">{size}</td><td className="max-md:hidden">{by}</td><td className="text-muted max-md:hidden">{changed}</td>
                  <td className="text-end"><More id={`file-${slug(name)}`} label={`More for ${name}`}><li><button data-toast={`${name} shared with your team`} data-toast-color="success">Share with team</button></li><li><button className="danger" data-remove="tr" data-said={`${name} deleted`}>Delete</button></li></More></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Dialog id="upload" size="md" title="Upload files">
        <form className="mt-5 grid gap-5" data-done="Files uploaded">
          <div className="dropzone"><label><input type="file" name="files" multiple /><Icon name="upload" /><strong>Drop files here, or choose them</strong><small>Up to 100 MB each</small></label></div>
          <label className="field">Folder<select className="select" name="folder">{folders.map(([name]) => <option key={name}>{name}</option>)}</select></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="upload">Cancel</button><button className="btn primary">Upload</button></div>
        </form>
      </Dialog>
    </>
  )
}
