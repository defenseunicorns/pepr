# Infra-Agnostic Artifact Distribution

We currently publish production artifacts to the following destinations:

- **CLI and library**: Distributed via [npm](https://www.npmjs.com/package/pepr).
- **Controller images**: Published to GitHub Container Registry (GHCR) and the UDS registry in two supported flavors:

| Flavor | GHCR image | UDS mirror |
| --- | --- | --- |
| `-upstream` | `ghcr.io/defenseunicorns/pepr/controller` | `registry.defenseunicorns.com/pepr-dev/controller` |
| `-unicorn` | `ghcr.io/defenseunicorns/pepr/private/controller` | `registry.defenseunicorns.com/pepr-dev/private/controller` |

Both flavors use `v<version>` tags for stable releases and `v<version>-nightly.<N>` tags for nightlies; the flavor name is not appended to the tag. The npm package is also mirrored as an OCI artifact at `registry.defenseunicorns.com/pepr-dev/npm/pepr:v<version>`.

## Iron Bank retirement in Pepr 3.0.0

> [!WARNING]
> **Advance notice — retirement in Pepr 3.0.0.** The documented Iron Bank CLI choice remains available in 2.x and will be removed in 3.0.0. That removal breaks existing commands and requires a major release under [SemVer §8](https://semver.org/#spec-item-8). Notify module owners and downstream CI maintainers before release so they can migrate commands, image references, and credentials. Default image selection and retained upstream/Unicorn publishing will stay unchanged. This notice changes no runtime behavior or release version.

Pepr 3.0.0 will retire the `-registry1` / Iron Bank publishing and testing path and remove `--registry "Iron Bank"`. The current 2.x CLI, Iron Bank E2E workflow, setup action, and build helper remain unchanged by this notice. Follow the [CLI migration guidance](docs/user-guide/pepr-cli.md#controller-image-flavors) before upgrading. Previously published artifacts and historical ADRs remain available.

Repository release and nightly scripts publish to GHCR and UDS only. Publishing in the external `repo1.dso.mil/dsop/opensource/defenseunicorns/pepr/controller` project remains unverified; retirement must be coordinated with its owners. Track that confirmation and downstream migration in [#3499](https://github.com/defenseunicorns/pepr/issues/3499).


---

## Fallback Distribution Strategy

If access to these services is lost, Pepr artifacts can be distributed through **any OCI-compliant registry** using the following process:

### **Run a Local `zot` Registry**

```bash
docker run --platform linux/amd64 -d -p 3333:5000 --name oras-quickstart ghcr.io/project-zot/zot-linux-amd64:latest
```

### **Build the Pepr Image and Library**

```bash
npm run build:image
```

### **Push Artifacts to the Local Registry**

```bash
oras push --plain-http localhost:3333/pepr-library:v0.38.1 \
   --artifact-type application/vnd.pepr.module.layer.v1 \
   pepr-0.0.0-development.tgz

docker tag pepr:dev localhost:3333/pepr:v0.38.1
docker push localhost:3333/pepr:v0.38.1
```

### **Pull Artifacts from the Local Registry**

```bash
oras pull localhost:3333/pepr-library:v0.38.1 
docker pull localhost:3333/pepr:v0.38.1
```

### **View Artifacts in the Registry**

```bash
oras discover localhost:3333/pepr-library:v0.38.1
```

---

This workflow ensures we can continue to build, ship, and consume Pepr artifacts without dependency on any specific infrastructure provider.
