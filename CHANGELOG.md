# Changelog

## Unreleased

### Breaking Changes

**Release impact: Pepr 3.0.0 required.** Removing the documented `pepr build --registry "Iron Bank"` value breaks the public CLI contract: commands accepted in 2.x will fail argument validation. [SemVer §8](https://semver.org/#spec-item-8) requires a major version increment for incompatible public API changes, with minor and patch reset to zero. Release this removal in 3.0.0, rather than a 2.x minor or patch release. Default builds, `--registry GitHub`, `--custom-image`, and `--registry-info` retain their behavior.

* Retire the `-registry1` / Iron Bank integration and `pepr build --registry "Iron Bank"`. Supported flavors are `-upstream` and `-unicorn`, with `v<version>` image tags in separate GHCR/UDS repositories. Remove the retired option to use upstream, or select an image with `--custom-image`, then rebuild and redeploy manifests. See the [migration guidance](docs/user-guide/pepr-cli.md#controller-image-flavors) and [retirement follow-up](infra-agnostic-artifact-distribution.md#iron-bank-retirement). This CLI removal requires a breaking-change release; existing releases and published artifacts remain unchanged. ([#3499](https://github.com/defenseunicorns/pepr/issues/3499))

## [2.1.1](https://github.com/defenseunicorns/pepr/compare/v2.1.0...v2.1.1) (2026-12-17)


### Bug Fixes

* **docs:** corrected broken link ([#3525](https://github.com/defenseunicorns/pepr/issues/3525)) ([e5c2d1f](https://github.com/defenseunicorns/pepr/commit/e5c2d1fb558ee31b7eb41ccf40afaeaf1414d237))

## [2.1.0](https://github.com/defenseunicorns/pepr/compare/v2.0.9...v2.1.0) (2026-12-17)


### Features

* warn when mutating name filter skips generateName CREATE ([#3513](https://github.com/defenseunicorns/pepr/issues/3513)) ([513b640](https://github.com/defenseunicorns/pepr/commit/513b64023e4fa34cff541263122c39b25bd983e1))


### Bug Fixes

* scope webhook chart value replacements to their YAML keys ([#3506](https://github.com/defenseunicorns/pepr/issues/3506)) ([736dc58](https://github.com/defenseunicorns/pepr/commit/736dc58744613bb5e9e6890ea71947a37251aade))
* validate --registry-info format before building the controller image ([#3511](https://github.com/defenseunicorns/pepr/issues/3511)) ([be35b49](https://github.com/defenseunicorns/pepr/commit/be35b49d82ba0a0640b0ed1fd99c99febfcbaad5))


### Documentation

* announce Iron Bank retirement in Pepr 3.0.0 ([#3501](https://github.com/defenseunicorns/pepr/issues/3501)) ([80febd9](https://github.com/defenseunicorns/pepr/commit/80febd907c8337fc543d0b1b17bd1fa5a017c2a1))


### Dependencies

* bump googleapis/release-please-action from 5.0.0 to 5.0.2 in the actions-minor-patch group ([#3521](https://github.com/defenseunicorns/pepr/issues/3521)) ([1aae1f8](https://github.com/defenseunicorns/pepr/commit/1aae1f8c1b75f59a0ad0e9fc67b1495639638d56))
* bump kubernetes-fluent-client from 3.12.8 to 3.12.9 ([#3524](https://github.com/defenseunicorns/pepr/issues/3524)) ([6d80ae8](https://github.com/defenseunicorns/pepr/commit/6d80ae80382df489ffeb26ccbdf0f0b7e7554a57))
* bump the actions-minor-patch group across 1 directory with 2 updates ([#3510](https://github.com/defenseunicorns/pepr/issues/3510)) ([f4fd0f0](https://github.com/defenseunicorns/pepr/commit/f4fd0f0b4785a60bb124fe3acb19af93fe7efd5c))
* bump the codeql-action group with 4 updates ([#3522](https://github.com/defenseunicorns/pepr/issues/3522)) ([6aa4c6d](https://github.com/defenseunicorns/pepr/commit/6aa4c6d1091a0aa66eec344e09bfe46315572506))
* **deps-dev:** bump the development-dependencies group across 1 directory with 6 updates ([#3504](https://github.com/defenseunicorns/pepr/issues/3504)) ([4526c56](https://github.com/defenseunicorns/pepr/commit/4526c5623d70faa575bc952f35d45f3ef1ed1931))
* **deps-dev:** bump the development-dependencies group with 2 updates ([#3509](https://github.com/defenseunicorns/pepr/issues/3509)) ([a4670b8](https://github.com/defenseunicorns/pepr/commit/a4670b87956413f6c387ee564ea0b0bd536249ea))
* **deps-dev:** bump the development-dependencies group with 2 updates ([#3517](https://github.com/defenseunicorns/pepr/issues/3517)) ([24bb823](https://github.com/defenseunicorns/pepr/commit/24bb823529ef169b61c2d1ca5b53d0384e9033cf))
* **deps-dev:** bump the development-dependencies group with 2 updates ([#3520](https://github.com/defenseunicorns/pepr/issues/3520)) ([702fe77](https://github.com/defenseunicorns/pepr/commit/702fe7755064ecb8a3e424c1246e53a67d05ea9b))
* **deps:** bump fast-json-patch from 3.1.2 to 3.1.3 in the production-dependencies group ([#3519](https://github.com/defenseunicorns/pepr/issues/3519)) ([84a532d](https://github.com/defenseunicorns/pepr/commit/84a532dd23554eab7c349d5135b5aeec4f0a7f38))
* **deps:** bump the production-dependencies group with 2 updates ([#3503](https://github.com/defenseunicorns/pepr/issues/3503)) ([d95af6c](https://github.com/defenseunicorns/pepr/commit/d95af6c2a2d5f2e6de0aa3a38fcef9056c9415c6))
* **deps:** bump the production-dependencies group with 2 updates ([#3516](https://github.com/defenseunicorns/pepr/issues/3516)) ([e0a4ca1](https://github.com/defenseunicorns/pepr/commit/e0a4ca1c76bff386e1a1c1e8c0d1d80f11cebc4a))
* **docker:** bump defenseunicorns.com/node in / ([#3498](https://github.com/defenseunicorns/pepr/issues/3498)) ([68fd9aa](https://github.com/defenseunicorns/pepr/commit/68fd9aa9378a2c9d9230e9d5ab1743f1afa3436b))
* **docker:** bump defenseunicorns.com/node in / ([#3507](https://github.com/defenseunicorns/pepr/issues/3507)) ([41d82c0](https://github.com/defenseunicorns/pepr/commit/41d82c0587308a8608b71437c7d00b9ab8c53880))
* **docker:** bump defenseunicorns.com/node in / ([#3508](https://github.com/defenseunicorns/pepr/issues/3508)) ([3361383](https://github.com/defenseunicorns/pepr/commit/3361383401cfbf448bd52dc5346d0fd87c39291e))
* **docker:** bump defenseunicorns.com/node in / ([#3512](https://github.com/defenseunicorns/pepr/issues/3512)) ([6b809d4](https://github.com/defenseunicorns/pepr/commit/6b809d44ffa73dce095bdc8b45db7784b2e05b5b))
* **docker:** bump defenseunicorns.com/node in / ([#3514](https://github.com/defenseunicorns/pepr/issues/3514)) ([8638fc1](https://github.com/defenseunicorns/pepr/commit/8638fc1f352150b149b763a5e3dfa00a68ea0900))
* **docker:** bump defenseunicorns.com/node in / ([#3515](https://github.com/defenseunicorns/pepr/issues/3515)) ([46ae020](https://github.com/defenseunicorns/pepr/commit/46ae020ea8d78efdcccc208c1a84b77adc075b02))
* **docker:** bump defenseunicorns.com/node in / ([#3518](https://github.com/defenseunicorns/pepr/issues/3518)) ([761539b](https://github.com/defenseunicorns/pepr/commit/761539b9c7788950767c9570fea931f917b8d0fd))

## [2.0.9](https://github.com/defenseunicorns/pepr/compare/v2.0.8...v2.0.9) (2026-12-03)


### Documentation

* correct the watch resync delay setting ([#3476](https://github.com/defenseunicorns/pepr/issues/3476)) ([d93a409](https://github.com/defenseunicorns/pepr/commit/d93a409a24a11f8ccf1a884bf7d568da090cd6d9))


### Dependencies

* bump the actions-minor-patch group across 1 directory with 6 updates ([#3480](https://github.com/defenseunicorns/pepr/issues/3480)) ([15b9a99](https://github.com/defenseunicorns/pepr/commit/15b9a99f2b3569af67a23d9ea62cab3a62202b67))
* bump the actions-minor-patch group with 4 updates ([#3487](https://github.com/defenseunicorns/pepr/issues/3487)) ([7086345](https://github.com/defenseunicorns/pepr/commit/708634578cb012acce223482897627e0b1c65ae8))
* bump the codeql-action group with 4 updates ([#3488](https://github.com/defenseunicorns/pepr/issues/3488)) ([50ed72b](https://github.com/defenseunicorns/pepr/commit/50ed72b4e4959798e6305bbe45c114846c24d121))
* **deps-dev:** bump the development-dependencies group across 1 directory with 4 updates ([#3486](https://github.com/defenseunicorns/pepr/issues/3486)) ([b4c200e](https://github.com/defenseunicorns/pepr/commit/b4c200e953012da7edefddfbe5661bfe97c1151b))
* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 in the npm-security group across 1 directory ([#3489](https://github.com/defenseunicorns/pepr/issues/3489)) ([bf4357b](https://github.com/defenseunicorns/pepr/commit/bf4357b21158eb82ebbc8c573958cbecc04c5cd1))
* **deps:** bump kubernetes-fluent-client from 3.12.7 to 3.12.8 ([#3493](https://github.com/defenseunicorns/pepr/issues/3493)) ([691eaff](https://github.com/defenseunicorns/pepr/commit/691eaffe5000256a13878c87844bcdf27d4c32da))
* **deps:** bump the npm-security group across 1 directory with 2 updates ([#3491](https://github.com/defenseunicorns/pepr/issues/3491)) ([7c04982](https://github.com/defenseunicorns/pepr/commit/7c04982282f262ae7c8b0cc656b35e398f988d9b))
* **deps:** bump the production-dependencies group across 1 directory with 4 updates ([#3469](https://github.com/defenseunicorns/pepr/issues/3469)) ([423ffde](https://github.com/defenseunicorns/pepr/commit/423ffded4e79f0d6f27d2cbdc03c4f691cdfba3e))
* **deps:** bump the production-dependencies group with 3 updates ([#3485](https://github.com/defenseunicorns/pepr/issues/3485)) ([e6cc9b2](https://github.com/defenseunicorns/pepr/commit/e6cc9b26309df42c0cd1765ce18f92da6bee006c))
* **docker:** bump defenseunicorns.com/node in / ([#3473](https://github.com/defenseunicorns/pepr/issues/3473)) ([2c7999e](https://github.com/defenseunicorns/pepr/commit/2c7999eaed31eb173e2a7f21f63d8d984981a12e))
* **docker:** bump defenseunicorns.com/node in / ([#3475](https://github.com/defenseunicorns/pepr/issues/3475)) ([7d3f2c6](https://github.com/defenseunicorns/pepr/commit/7d3f2c6d10f1c04d928c02872d1ab21b3d027554))
* **docker:** bump defenseunicorns.com/node in / ([#3484](https://github.com/defenseunicorns/pepr/issues/3484)) ([9cd7882](https://github.com/defenseunicorns/pepr/commit/9cd78822b3c5dbc0c9dd1f12e21ee4a44033b02e))
* **docker:** bump defenseunicorns.com/node in / ([#3490](https://github.com/defenseunicorns/pepr/issues/3490)) ([3ae0f22](https://github.com/defenseunicorns/pepr/commit/3ae0f222f7d7712cfd514c8cd009d23776a07a15))
* **docker:** bump defenseunicorns.com/node in / ([#3492](https://github.com/defenseunicorns/pepr/issues/3492)) ([ab020c1](https://github.com/defenseunicorns/pepr/commit/ab020c1e35307081bc6a5cbfb610a504afd82007))
* upgrade ESLint stack to patched minimatch ([#3471](https://github.com/defenseunicorns/pepr/issues/3471)) ([7ec1d4f](https://github.com/defenseunicorns/pepr/commit/7ec1d4f83c398e1fa944b9c95de247993fdeca09))

## [2.0.8](https://github.com/defenseunicorns/pepr/compare/v2.0.7...v2.0.8) (2026-11-19)


### Bug Fixes

* **ci:** authenticate soak image builds to Chainguard ([#3429](https://github.com/defenseunicorns/pepr/issues/3429)) ([f1716b6](https://github.com/defenseunicorns/pepr/commit/f1716b68c4b0ff2f6c6fe80e18384fcbb324db33))
* **ci:** disable attestations for UDS smoke image ([#3458](https://github.com/defenseunicorns/pepr/issues/3458)) ([6ba4e1c](https://github.com/defenseunicorns/pepr/commit/6ba4e1c1a63e7689aea56c91b3bf96394a42e421))
* **ci:** pin repaired examples harness and run checks on PR stacks ([#3459](https://github.com/defenseunicorns/pepr/issues/3459)) ([f73eb93](https://github.com/defenseunicorns/pepr/commit/f73eb9387ef26cff1ff6efcfc1537f0e1db00ef1))
* decoding null values in secrets ([#3456](https://github.com/defenseunicorns/pepr/issues/3456)) ([e069f84](https://github.com/defenseunicorns/pepr/commit/e069f846c8a3868af30894c75adc845562d0efe8))


### Dependencies

* bump azure/setup-kubectl from 5.1.0 to 5.2.0 ([#3417](https://github.com/defenseunicorns/pepr/issues/3417)) ([6cab303](https://github.com/defenseunicorns/pepr/commit/6cab303d6dec695df85715e3d977dfecf9030e65))
* bump chainguard-dev/setup-chainctl from 0.5.1 to 0.6.0 ([#3448](https://github.com/defenseunicorns/pepr/issues/3448)) ([010fd7f](https://github.com/defenseunicorns/pepr/commit/010fd7feaab5188bbde04c095ee72176352e92ab))
* bump docker/login-action from 4.6.0 to 4.7.0 ([#3435](https://github.com/defenseunicorns/pepr/issues/3435)) ([dba4ba7](https://github.com/defenseunicorns/pepr/commit/dba4ba730666ef6ab8aabd8c09b3561c3f49aa78))
* bump docker/login-action from 4.7.0 to 4.8.0 ([#3452](https://github.com/defenseunicorns/pepr/issues/3452)) ([d1959ec](https://github.com/defenseunicorns/pepr/commit/d1959ec60f099fcdb420c9b9ae51e72b3b794702))
* bump kubernetes-fluent-client to 3.12.7 ([#3472](https://github.com/defenseunicorns/pepr/issues/3472)) ([e817bb9](https://github.com/defenseunicorns/pepr/commit/e817bb9314dfeecc2d3ea84704ea09516a28c4a2))
* bump oras-project/setup-oras from 2.0.2 to 2.0.3 ([#3438](https://github.com/defenseunicorns/pepr/issues/3438)) ([303e3bf](https://github.com/defenseunicorns/pepr/commit/303e3bf1720ca5115efd04f677ed5a6b45dfd41d))
* bump step-security/harden-runner from 2.22.1 to 2.22.2 ([#3426](https://github.com/defenseunicorns/pepr/issues/3426)) ([eaede3d](https://github.com/defenseunicorns/pepr/commit/eaede3d16905d57a94e64321ca2bfd9e6ed6f446))
* bump step-security/harden-runner from 2.22.2 to 2.22.3 ([#3439](https://github.com/defenseunicorns/pepr/issues/3439)) ([bd5668b](https://github.com/defenseunicorns/pepr/commit/bd5668b501d14d514f1e0a4d7e97caa8e56da1f0))
* bump step-security/harden-runner from 2.22.3 to 2.22.4 ([#3453](https://github.com/defenseunicorns/pepr/issues/3453)) ([27a07c8](https://github.com/defenseunicorns/pepr/commit/27a07c83562689a6f4421380781ebf5876133d8b))
* bump the actions-minor-patch group with 2 updates ([#3470](https://github.com/defenseunicorns/pepr/issues/3470)) ([90bff9c](https://github.com/defenseunicorns/pepr/commit/90bff9c844f5dc148232550f19cea45070f3454f))
* bump the codeql-action group with 4 updates ([#3432](https://github.com/defenseunicorns/pepr/issues/3432)) ([c2a49be](https://github.com/defenseunicorns/pepr/commit/c2a49befebdd6e6326103aa765b667bf12f3e2d3))
* bump the codeql-action group with 4 updates ([#3447](https://github.com/defenseunicorns/pepr/issues/3447)) ([fa302d4](https://github.com/defenseunicorns/pepr/commit/fa302d476ee7691b149c7bc9dc32388589c38003))
* bump the codeql-action group with 4 updates ([#3451](https://github.com/defenseunicorns/pepr/issues/3451)) ([020cd63](https://github.com/defenseunicorns/pepr/commit/020cd634dacda48d19c0bf039a05ac706f0e2e2c))
* bump trufflesecurity/trufflehog from 3.99.2 to 3.99.3 ([#3427](https://github.com/defenseunicorns/pepr/issues/3427)) ([bc15d2f](https://github.com/defenseunicorns/pepr/commit/bc15d2fa64ffcd0d65c430921696ab04246ad570))
* bump trufflesecurity/trufflehog from 3.99.3 to 3.99.7 ([#3434](https://github.com/defenseunicorns/pepr/issues/3434)) ([9fed018](https://github.com/defenseunicorns/pepr/commit/9fed018101003c955d290bb477057fe75293ef33))
* bump trufflesecurity/trufflehog from 3.99.7 to 3.99.8 ([#3449](https://github.com/defenseunicorns/pepr/issues/3449)) ([7bf7aa5](https://github.com/defenseunicorns/pepr/commit/7bf7aa5f30d4d1eeee578d6d32554d94a952fd9a))
* **deps-dev:** bump fast-uri from 3.1.8 to 3.1.9 ([#3421](https://github.com/defenseunicorns/pepr/issues/3421)) ([409c128](https://github.com/defenseunicorns/pepr/commit/409c1282a16101fe865675c9474826c41ad71803))
* **deps-dev:** bump the development-dependencies group across 1 directory with 2 updates ([#3468](https://github.com/defenseunicorns/pepr/issues/3468)) ([6fff623](https://github.com/defenseunicorns/pepr/commit/6fff623cae878fac5545a98a4e6849386e0646d2))
* **deps-dev:** bump the development-dependencies group across 1 directory with 4 updates ([#3446](https://github.com/defenseunicorns/pepr/issues/3446)) ([ba1aae0](https://github.com/defenseunicorns/pepr/commit/ba1aae0eb7b9b8a00aafc9a1f17a9a5bf611fb89))
* **deps-dev:** bump the development-dependencies group with 3 updates ([#3425](https://github.com/defenseunicorns/pepr/issues/3425)) ([b7a92ee](https://github.com/defenseunicorns/pepr/commit/b7a92eee2a5bfb06ca77848680d8ccc8c1a4fd12))
* **deps-dev:** migrate Vitest and coverage to v5 ([#3430](https://github.com/defenseunicorns/pepr/issues/3430)) ([eb019fb](https://github.com/defenseunicorns/pepr/commit/eb019fbaf38fc5925159a59b46f2ac6fe5469be9))
* **deps:** bump fast-copy from 4.0.0 to 4.3.0 ([#3394](https://github.com/defenseunicorns/pepr/issues/3394)) ([670f123](https://github.com/defenseunicorns/pepr/commit/670f123d12505bff6c9805e75200f4e6b15fc194))
* **deps:** bump node-forge from 1.4.0 to 1.4.3 ([#3457](https://github.com/defenseunicorns/pepr/issues/3457)) ([8713e36](https://github.com/defenseunicorns/pepr/commit/8713e36d44a3347e49388be4dfa00436f82da727))
* **deps:** bump the production-dependencies group across 1 directory with 3 updates ([#3445](https://github.com/defenseunicorns/pepr/issues/3445)) ([eba2705](https://github.com/defenseunicorns/pepr/commit/eba27050d66e2de9e5425717f72a988c0dad3a3b))
* **deps:** bump the production-dependencies group with 2 updates ([#3424](https://github.com/defenseunicorns/pepr/issues/3424)) ([0fe8831](https://github.com/defenseunicorns/pepr/commit/0fe883186eb67bac2a73dee43413db5de59d5972))
* **docker:** bump defenseunicorns.com/node in / ([#3428](https://github.com/defenseunicorns/pepr/issues/3428)) ([14bda83](https://github.com/defenseunicorns/pepr/commit/14bda83468d412a3ed04bd075e25c95ed3117b1a))
* **docker:** bump defenseunicorns.com/node in / ([#3431](https://github.com/defenseunicorns/pepr/issues/3431)) ([64d9f76](https://github.com/defenseunicorns/pepr/commit/64d9f7677cef1af6b15f5e1f1736dd632f625621))
* **docker:** bump defenseunicorns.com/node in / ([#3436](https://github.com/defenseunicorns/pepr/issues/3436)) ([480ed8c](https://github.com/defenseunicorns/pepr/commit/480ed8cada2c4cbbda43f6bf92925e91c57f3d04))
* **docker:** bump defenseunicorns.com/node in / ([#3440](https://github.com/defenseunicorns/pepr/issues/3440)) ([240632a](https://github.com/defenseunicorns/pepr/commit/240632ac231f38e9e93b6ac9a9da114e610e8f41))
* **docker:** bump defenseunicorns.com/node in / ([#3444](https://github.com/defenseunicorns/pepr/issues/3444)) ([b363169](https://github.com/defenseunicorns/pepr/commit/b363169e3597a79c6c7b55a21b65677b0b23980b))
* **docker:** bump defenseunicorns.com/node in / ([#3454](https://github.com/defenseunicorns/pepr/issues/3454)) ([f98f87f](https://github.com/defenseunicorns/pepr/commit/f98f87f39f3eea78ecf0016ccda4dc5daa9e3d01))
* **docker:** bump defenseunicorns.com/node in / ([#3467](https://github.com/defenseunicorns/pepr/issues/3467)) ([b436141](https://github.com/defenseunicorns/pepr/commit/b4361412ea624ddd9b68070f1512bb43984f7d17))

## [2.0.7](https://github.com/defenseunicorns/pepr/compare/v2.0.6...v2.0.7) (2026-10-26)


### Dependencies

* **deps:** bump body-parser from 2.3.0 to 2.4.0 ([#3422](https://github.com/defenseunicorns/pepr/issues/3422)) ([f85bcdf](https://github.com/defenseunicorns/pepr/commit/f85bcdf723f91ea889bd1206908b12456960dfe2))
* update kubernetes-fluent-client to 3.12.6 ([#3418](https://github.com/defenseunicorns/pepr/issues/3418)) ([5ecd42d](https://github.com/defenseunicorns/pepr/commit/5ecd42daf8ecccfde1abf52f2f4e28492b180895))

## [2.0.6](https://github.com/defenseunicorns/pepr/compare/v2.0.5...v2.0.6) (2026-10-23)


### Bug Fixes

* **ci:** align UDS smoke KFC with candidate Pepr ([#3419](https://github.com/defenseunicorns/pepr/issues/3419)) ([0279d66](https://github.com/defenseunicorns/pepr/commit/0279d665a60dbb5e8948abd9b28a3315224a7574))
* **ci:** verify provenance after release publishing completes ([#3409](https://github.com/defenseunicorns/pepr/issues/3409)) ([b7e26c3](https://github.com/defenseunicorns/pepr/commit/b7e26c34050f5810ff4f7b4c1133acb472315c83))


### Dependencies

* bump actions/setup-node from 7.0.0 to 7.1.0 ([#3401](https://github.com/defenseunicorns/pepr/issues/3401)) ([c1a4311](https://github.com/defenseunicorns/pepr/commit/c1a43111d713231f2f1052dbfad309f21175adfa))
* bump actions/upload-artifact from 7.0.1 to 7.0.2 ([#3415](https://github.com/defenseunicorns/pepr/issues/3415)) ([696302e](https://github.com/defenseunicorns/pepr/commit/696302ec9614abda5d2f9c7c73aad1621f3f80b5))
* bump ossf/scorecard-action from 2.4.4 to 2.5.0 ([#3416](https://github.com/defenseunicorns/pepr/issues/3416)) ([5f1787f](https://github.com/defenseunicorns/pepr/commit/5f1787f2a4907dacd6e402444772e09482f46ea8))
* bump the codeql-action group with 4 updates ([#3414](https://github.com/defenseunicorns/pepr/issues/3414)) ([20c5ac3](https://github.com/defenseunicorns/pepr/commit/20c5ac3e58ba74260556964934afa16fd28d6f7a))
* **deps-dev:** bump undici from 8.12.0 to 8.12.2 in the development-dependencies group ([#3411](https://github.com/defenseunicorns/pepr/issues/3411)) ([23082fc](https://github.com/defenseunicorns/pepr/commit/23082fc2e9bda4e4c2b88f718488fce0be19bb2e))
* **deps:** bump the production-dependencies group across 1 directory with 6 updates ([#3406](https://github.com/defenseunicorns/pepr/issues/3406)) ([c90fa2c](https://github.com/defenseunicorns/pepr/commit/c90fa2ce3f29ea23e3f90bc8ee05d4be6c06f25b))
* **docker:** bump defenseunicorns.com/node in / ([#3413](https://github.com/defenseunicorns/pepr/issues/3413)) ([6c4140d](https://github.com/defenseunicorns/pepr/commit/6c4140d81a3b63d7bf261d2111b26a582bed2e3e))

## [2.0.5](https://github.com/defenseunicorns/pepr/compare/v2.0.4...v2.0.5) (2026-10-21)


### Bug Fixes

* integration test version check ([#3407](https://github.com/defenseunicorns/pepr/issues/3407)) ([999ec2a](https://github.com/defenseunicorns/pepr/commit/999ec2a276479aeb2427954dac2467e5850a2db3))

### Dependencies

* Update kubernetes-fluent-client to 3.12.5

## [2.0.4](https://github.com/defenseunicorns/pepr/compare/v2.0.3...v2.0.4) (2026-10-20)


### Dependencies

* bump actions/create-github-app-token from 3.2.0 to 3.3.0 ([#3400](https://github.com/defenseunicorns/pepr/issues/3400)) ([9b8e7b8](https://github.com/defenseunicorns/pepr/commit/9b8e7b8e3fc0b1ede21bc1fa660bb7beed0f21f5))
* bump actions/download-artifact from 8.0.1 to 8.0.2 ([#3388](https://github.com/defenseunicorns/pepr/issues/3388)) ([9fa35ac](https://github.com/defenseunicorns/pepr/commit/9fa35ac26f34e54e4b0e9a9a2b12c845fd78136e))
* bump actions/upload-artifact from 6.0.0 to 7.0.1 ([#3348](https://github.com/defenseunicorns/pepr/issues/3348)) ([fc5a249](https://github.com/defenseunicorns/pepr/commit/fc5a2492418644804222ab6b4c2a29cb77bd78a6))
* bump anchore/sbom-action from 0.24.2 to 0.24.3 ([#3383](https://github.com/defenseunicorns/pepr/issues/3383)) ([aed3361](https://github.com/defenseunicorns/pepr/commit/aed3361043c20e8d27050afd10cfa892040b238a))
* bump codecov/codecov-action from 7.0.0 to 7.1.0 ([#3361](https://github.com/defenseunicorns/pepr/issues/3361)) ([d6af8cf](https://github.com/defenseunicorns/pepr/commit/d6af8cfd51f3943207fce03ec5b3008429466cec))
* bump codecov/codecov-action from 7.1.0 to 7.1.1 ([#3368](https://github.com/defenseunicorns/pepr/issues/3368)) ([3aeb554](https://github.com/defenseunicorns/pepr/commit/3aeb554eb174f1917684864bc7a52c7b4c481cd5))
* bump docker/setup-buildx-action from 4.3.0 to 4.4.0 ([#3363](https://github.com/defenseunicorns/pepr/issues/3363)) ([9454d85](https://github.com/defenseunicorns/pepr/commit/9454d857c9b5d4c0a40a2b52d6bf659bc741213f))
* bump oras-project/setup-oras from 2.0.1 to 2.0.2 ([#3382](https://github.com/defenseunicorns/pepr/issues/3382)) ([623d8b1](https://github.com/defenseunicorns/pepr/commit/623d8b1570a4047442898b724e72f323848e7428))
* bump step-security/harden-runner from 2.21.1 to 2.22.1 ([#3399](https://github.com/defenseunicorns/pepr/issues/3399)) ([9b2e5db](https://github.com/defenseunicorns/pepr/commit/9b2e5db2d573034bad4a1ad08853d3fea49bd771))
* bump the codeql-action group across 1 directory with 4 updates ([#3378](https://github.com/defenseunicorns/pepr/issues/3378)) ([b734d83](https://github.com/defenseunicorns/pepr/commit/b734d838b19f26921dbc1e54e2094abb13144c56))
* bump the codeql-action group with 4 updates ([#3366](https://github.com/defenseunicorns/pepr/issues/3366)) ([341cd73](https://github.com/defenseunicorns/pepr/commit/341cd735f86b92c0bc1faf88a43401e691a1247a))
* bump trufflesecurity/trufflehog from 3.97.4 to 3.97.5 ([#3369](https://github.com/defenseunicorns/pepr/issues/3369)) ([f5d8165](https://github.com/defenseunicorns/pepr/commit/f5d81658a6a5168c10c5b0962fc85da6a24d805b))
* bump trufflesecurity/trufflehog from 3.97.5 to 3.99.0 ([#3386](https://github.com/defenseunicorns/pepr/issues/3386)) ([e373f1b](https://github.com/defenseunicorns/pepr/commit/e373f1b7ce4fa88591e662ca330c2c7f03691030))
* bump trufflesecurity/trufflehog from 3.99.0 to 3.99.2 ([#3402](https://github.com/defenseunicorns/pepr/issues/3402)) ([241f672](https://github.com/defenseunicorns/pepr/commit/241f672a4fa69b4f59b59f50264c12cd5f4fed06))
* **deps-dev:** bump fast-check from 4.9.0 to 4.10.0 in the development-dependencies group ([#3356](https://github.com/defenseunicorns/pepr/issues/3356)) ([2565e1a](https://github.com/defenseunicorns/pepr/commit/2565e1a2c3f6e3b6ed9184b602a07995ab9f1f54))
* **deps-dev:** bump js-yaml from 5.4.1 to 5.4.2 in the development-dependencies group ([#3358](https://github.com/defenseunicorns/pepr/issues/3358)) ([bb3974e](https://github.com/defenseunicorns/pepr/commit/bb3974ec1ca8e9b23dfe793380fb37cade7e43aa))
* **deps-dev:** bump js-yaml from 5.4.3 to 5.5.0 ([#3390](https://github.com/defenseunicorns/pepr/issues/3390)) ([432908f](https://github.com/defenseunicorns/pepr/commit/432908fa386a5e1e452df9f4dcf6c3c4a86b1e85))
* **deps-dev:** bump the development-dependencies group across 1 directory with 10 updates ([#3387](https://github.com/defenseunicorns/pepr/issues/3387)) ([d3c2f56](https://github.com/defenseunicorns/pepr/commit/d3c2f568ea565a2915bfc08ece510074cd90c32f))
* **deps-dev:** bump the development-dependencies group with 2 updates ([#3396](https://github.com/defenseunicorns/pepr/issues/3396)) ([9ea2e21](https://github.com/defenseunicorns/pepr/commit/9ea2e215052b31471600ab6227f524021946d465))
* **deps-dev:** bump the development-dependencies group with 3 updates ([#3365](https://github.com/defenseunicorns/pepr/issues/3365)) ([4e09168](https://github.com/defenseunicorns/pepr/commit/4e09168f642bfe47d2accf0ed5a07c5a4b0cbca7))
* **deps-dev:** bump undici from 8.11.2 to 8.12.0 ([#3389](https://github.com/defenseunicorns/pepr/issues/3389)) ([78c9bba](https://github.com/defenseunicorns/pepr/commit/78c9bba9e77280bfc106d935febfc85f1eac52ff))
* **deps:** bump brace-expansion from 5.0.9 to 5.0.12 ([#3393](https://github.com/defenseunicorns/pepr/issues/3393)) ([2d61082](https://github.com/defenseunicorns/pepr/commit/2d6108207108159675bb5a0415a9ddc79c3a31c4))
* **deps:** bump ip-address from 10.5.0 to 10.7.4 ([#3375](https://github.com/defenseunicorns/pepr/issues/3375)) ([05c7598](https://github.com/defenseunicorns/pepr/commit/05c7598317fd2173e03403ed730b13291fca690f))
* **deps:** bump proxy-addr from 2.0.7 to 2.0.8 ([#3395](https://github.com/defenseunicorns/pepr/issues/3395)) ([736710f](https://github.com/defenseunicorns/pepr/commit/736710f11e8c199d0ab2ccf55fd00ad1824ca737))
* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([#3392](https://github.com/defenseunicorns/pepr/issues/3392)) ([228ae89](https://github.com/defenseunicorns/pepr/commit/228ae8916fbf9730bf52f7ac8af5a407ea6eecc0))
* **deps:** bump vite from 8.2.1 to 8.3.4 ([#3404](https://github.com/defenseunicorns/pepr/issues/3404)) ([46ed4c1](https://github.com/defenseunicorns/pepr/commit/46ed4c1ad719b3921a0bd5e155e2038dde344219))
* **docker:** bump defenseunicorns.com/node in / ([#3362](https://github.com/defenseunicorns/pepr/issues/3362)) ([ebe6ce9](https://github.com/defenseunicorns/pepr/commit/ebe6ce92e6793bae0b3e4b32d644de1f6ab992c8))
* **docker:** bump defenseunicorns.com/node in / ([#3367](https://github.com/defenseunicorns/pepr/issues/3367)) ([c76fa9c](https://github.com/defenseunicorns/pepr/commit/c76fa9c968cdd8c390c41a6fd1c96de063d7af27))
* **docker:** bump defenseunicorns.com/node in / ([#3374](https://github.com/defenseunicorns/pepr/issues/3374)) ([831c2ad](https://github.com/defenseunicorns/pepr/commit/831c2adf65f771c378ae2377a6470cd896efac7f))
* **docker:** bump defenseunicorns.com/node in / ([#3403](https://github.com/defenseunicorns/pepr/issues/3403)) ([f751239](https://github.com/defenseunicorns/pepr/commit/f751239eb251de0f446fb2011b7c1849aa74d8af))

## [2.0.3](https://github.com/defenseunicorns/pepr/compare/v2.0.2...v2.0.3) (2026-09-18)


### Bug Fixes

* **cli:** warn when using admin RBAC ([#3353](https://github.com/defenseunicorns/pepr/issues/3353)) ([801351a](https://github.com/defenseunicorns/pepr/commit/801351ae62a6baf17818e2ea1fb611b3fefbff6e))


### Documentation

* add release provenance guidance ([#3343](https://github.com/defenseunicorns/pepr/issues/3343)) ([f9e2735](https://github.com/defenseunicorns/pepr/commit/f9e27354fb20278da9c2d5e56d4f18ee3f19d2e0))


### Dependencies

* bump actions/download-artifact from 7.0.0 to 8.0.1 ([#3349](https://github.com/defenseunicorns/pepr/issues/3349)) ([42de5d1](https://github.com/defenseunicorns/pepr/commit/42de5d1cfe37a42533e1b7cd3e6c618b04797123))
* bump the codeql-action group with 4 updates ([#3352](https://github.com/defenseunicorns/pepr/issues/3352)) ([8629a7d](https://github.com/defenseunicorns/pepr/commit/8629a7d2c2fd30fa8c68ce194b2f85c627fc7c48))
* **deps-dev:** bump @types/node from 26.5.0 to 26.5.1 in the development-dependencies group ([#3350](https://github.com/defenseunicorns/pepr/issues/3350)) ([d9101d1](https://github.com/defenseunicorns/pepr/commit/d9101d1fa34d364d83a619ecbb34791a909a59e2))
* **docker:** bump defenseunicorns.com/node in / ([#3347](https://github.com/defenseunicorns/pepr/issues/3347)) ([89b8912](https://github.com/defenseunicorns/pepr/commit/89b8912b7460368223338b95a95440afa5215c6e))
* **docker:** bump defenseunicorns.com/node in / ([#3351](https://github.com/defenseunicorns/pepr/issues/3351)) ([9d3985f](https://github.com/defenseunicorns/pepr/commit/9d3985f48102867d565ae245630a3512267e109f))
* **docker:** bump defenseunicorns.com/node in / ([#3354](https://github.com/defenseunicorns/pepr/issues/3354)) ([0cafd94](https://github.com/defenseunicorns/pepr/commit/0cafd947aab098576b940ef7a2fd75f70464ba25))

## [2.0.2](https://github.com/defenseunicorns/pepr/compare/v2.0.1...v2.0.2) (2026-09-15)


### Bug Fixes

* **ci:** migrate provenance to GitHub artifact attestations ([#3339](https://github.com/defenseunicorns/pepr/issues/3339)) ([3095cfc](https://github.com/defenseunicorns/pepr/commit/3095cfcc233b93ed95b81fe65ddc60b455f34993))
* **ci:** publish npm releases with trusted publishing ([#3330](https://github.com/defenseunicorns/pepr/issues/3330)) ([a31d3f3](https://github.com/defenseunicorns/pepr/commit/a31d3f39fa8a45c49309ad326102136385105bc6))
* **ci:** replace ORAS installers with setup action ([#3338](https://github.com/defenseunicorns/pepr/issues/3338)) ([0573d98](https://github.com/defenseunicorns/pepr/commit/0573d981222906784e06b4ad312139f28df29fbc))


### Code Refactoring

* **ci:** reuse the release package across registries ([#3340](https://github.com/defenseunicorns/pepr/issues/3340)) ([45cae4f](https://github.com/defenseunicorns/pepr/commit/45cae4f7d53b6e2ddec6b77e302ab5cc328657ae))


### Dependencies

* bump trufflesecurity/trufflehog from 3.97.2 to 3.97.4 ([#3334](https://github.com/defenseunicorns/pepr/issues/3334)) ([a201a73](https://github.com/defenseunicorns/pepr/commit/a201a73400a34f29aaa2a6e31acb3ce66d700fc8))
* **deps-dev:** bump the development-dependencies group across 1 directory with 2 updates ([#3336](https://github.com/defenseunicorns/pepr/issues/3336)) ([9ba2e5a](https://github.com/defenseunicorns/pepr/commit/9ba2e5a5d19e0362ff7b014b32d642cc542319f7))
* **deps:** bump the production-dependencies group with 2 updates ([#3337](https://github.com/defenseunicorns/pepr/issues/3337)) ([f0780e8](https://github.com/defenseunicorns/pepr/commit/f0780e86118df7e8dc65cad5bef8ced350c87a5e))
* **docker:** bump defenseunicorns.com/node in / ([#3333](https://github.com/defenseunicorns/pepr/issues/3333)) ([44c27f9](https://github.com/defenseunicorns/pepr/commit/44c27f9b960d61c347e3ed55767a897b0f595213))

## [2.0.1](https://github.com/defenseunicorns/pepr/compare/v2.0.0...v2.0.1) (2026-09-09)


### Bug Fixes

* consume KFC watcher types from package root ([#3307](https://github.com/defenseunicorns/pepr/issues/3307)) ([eb70997](https://github.com/defenseunicorns/pepr/commit/eb709974750ed24c4d551ec35c9fdd6d05cc76a1))
* **dependabot:** use Chainguard pull-token credentials ([#3324](https://github.com/defenseunicorns/pepr/issues/3324)) ([ca1be71](https://github.com/defenseunicorns/pepr/commit/ca1be714d191d8c3845e7f6a15d6c613dcae140f))
* **deps:** use patch-package to allow update of @types/node to 26.2.0 ([#3282](https://github.com/defenseunicorns/pepr/issues/3282)) ([0113880](https://github.com/defenseunicorns/pepr/commit/0113880c2366355d90ea0bf7137cad6634a115ac))


### Dependencies

* bump anchore/sbom-action from 0.24.0 to 0.24.2 ([#3316](https://github.com/defenseunicorns/pepr/issues/3316)) ([11ce50f](https://github.com/defenseunicorns/pepr/commit/11ce50ff3a7357fe010814bb4a88e14d18e668ef))
* bump anchore/scan-action from 7.4.0 to 7.4.2 ([#3315](https://github.com/defenseunicorns/pepr/issues/3315)) ([85fabe0](https://github.com/defenseunicorns/pepr/commit/85fabe0c5d630922fdbe873796f0302bb0e4da34))
* bump anchore/scan-action/download-grype from 7.4.0 to 7.4.2 ([#3314](https://github.com/defenseunicorns/pepr/issues/3314)) ([f6b4c80](https://github.com/defenseunicorns/pepr/commit/f6b4c80d7cf447d97c9d8caa968389f2a6ecfb27))
* bump docker/setup-buildx-action from 4.2.0 to 4.3.0 ([#3290](https://github.com/defenseunicorns/pepr/issues/3290)) ([c937961](https://github.com/defenseunicorns/pepr/commit/c93796148d16cf797e0944d24120f772fa3ce901))
* bump dorny/paths-filter from 4.0.2 to 4.0.3 ([#3277](https://github.com/defenseunicorns/pepr/issues/3277)) ([5077db5](https://github.com/defenseunicorns/pepr/commit/5077db51796aaa6d8e7c1be4fb8acc40aa0526a4))
* bump peter-murray/workflow-application-token-action from 5.1.0 to 5.1.1 ([#3299](https://github.com/defenseunicorns/pepr/issues/3299)) ([5c50b71](https://github.com/defenseunicorns/pepr/commit/5c50b716a705e25e27a24a6081d7c8a94cefb6f2))
* bump step-security/harden-runner from 2.20.1 to 2.21.0 ([#3288](https://github.com/defenseunicorns/pepr/issues/3288)) ([20a74c9](https://github.com/defenseunicorns/pepr/commit/20a74c9928a1047434b5c9a463a9d1adcf2b0918))
* bump step-security/harden-runner from 2.21.0 to 2.21.1 ([#3317](https://github.com/defenseunicorns/pepr/issues/3317)) ([3c5af8e](https://github.com/defenseunicorns/pepr/commit/3c5af8eac83dbd93b2784ac380b7863993e77a1c))
* bump the codeql-action group across 1 directory with 4 updates ([#3306](https://github.com/defenseunicorns/pepr/issues/3306)) ([9c912ed](https://github.com/defenseunicorns/pepr/commit/9c912ed122da1a7f8b45b7a6adeb09b721fde09b))
* bump the codeql-action group with 4 updates ([#3285](https://github.com/defenseunicorns/pepr/issues/3285)) ([d9be1c7](https://github.com/defenseunicorns/pepr/commit/d9be1c7128d9fe2e6e36885caada391f646c04a2))
* bump the codeql-action group with 4 updates ([#3295](https://github.com/defenseunicorns/pepr/issues/3295)) ([a7733cc](https://github.com/defenseunicorns/pepr/commit/a7733ccb82c3f6b60e471ea03eb46e1d34ef6164))
* bump trufflesecurity/trufflehog from 3.96.0 to 3.97.0 ([#3286](https://github.com/defenseunicorns/pepr/issues/3286)) ([0056bfa](https://github.com/defenseunicorns/pepr/commit/0056bfacf28acc76e9db534c94c15852594e2837))
* bump trufflesecurity/trufflehog from 3.97.0 to 3.97.1 ([#3300](https://github.com/defenseunicorns/pepr/issues/3300)) ([b9c0e0d](https://github.com/defenseunicorns/pepr/commit/b9c0e0d726d4e85204401b0d2dc4bdfe556c5d16))
* bump trufflesecurity/trufflehog from 3.97.1 to 3.97.2 ([#3323](https://github.com/defenseunicorns/pepr/issues/3323)) ([b1f1bf9](https://github.com/defenseunicorns/pepr/commit/b1f1bf9840fd76737b58b8bf2004dcf73ac832b8))
* **deps-dev:** bump fast-uri from 3.1.5 to 3.1.7 ([#3303](https://github.com/defenseunicorns/pepr/issues/3303)) ([f6d2803](https://github.com/defenseunicorns/pepr/commit/f6d2803332590aff94a9256a3a2804a5dd40b7bf))
* **deps-dev:** bump the development-dependencies group across 1 directory with 2 updates ([#3322](https://github.com/defenseunicorns/pepr/issues/3322)) ([89015ad](https://github.com/defenseunicorns/pepr/commit/89015ada75034158d2cf222d54131785ef5b3239))
* **deps-dev:** bump the development-dependencies group across 1 directory with 3 updates ([#3284](https://github.com/defenseunicorns/pepr/issues/3284)) ([e20e53e](https://github.com/defenseunicorns/pepr/commit/e20e53e7c7501cd721d694b053bfb7ef700b8fb2))
* **deps-dev:** bump the development-dependencies group across 1 directory with 3 updates ([#3291](https://github.com/defenseunicorns/pepr/issues/3291)) ([a594426](https://github.com/defenseunicorns/pepr/commit/a594426d40eecfcade2389558628e5ce6fbbe2bf))
* **deps-dev:** bump the development-dependencies group across 1 directory with 4 updates ([#3318](https://github.com/defenseunicorns/pepr/issues/3318)) ([f5243ca](https://github.com/defenseunicorns/pepr/commit/f5243ca916d975c5dd29f21b7f0682e18a25030c))
* **deps-dev:** bump the development-dependencies group with 2 updates ([#3301](https://github.com/defenseunicorns/pepr/issues/3301)) ([c45708d](https://github.com/defenseunicorns/pepr/commit/c45708d85d95156de109a9e6a61a5b52dcd51001))
* **deps-dev:** bump tsx from 4.23.5 to 4.23.8 in the development-dependencies group ([#3276](https://github.com/defenseunicorns/pepr/issues/3276)) ([d1255cf](https://github.com/defenseunicorns/pepr/commit/d1255cf62c5b0c5ea6cbe1b7792b68d5a6e4574e))
* **deps:** bump @humanfs/node from 0.16.7 to 0.16.8 ([#3305](https://github.com/defenseunicorns/pepr/issues/3305)) ([205a6c6](https://github.com/defenseunicorns/pepr/commit/205a6c6ac9442ad59f42c3ca581f762e8bed20f8))
* **deps:** bump globals from 17.10.0 to 17.11.0 in the production-dependencies group ([#3283](https://github.com/defenseunicorns/pepr/issues/3283)) ([b16fc8b](https://github.com/defenseunicorns/pepr/commit/b16fc8b7976f1dce5c45b8e6f282a3838dda1508))
* **deps:** bump globals from 17.11.0 to 17.12.0 in the production-dependencies group across 1 directory ([#3321](https://github.com/defenseunicorns/pepr/issues/3321)) ([f01be3c](https://github.com/defenseunicorns/pepr/commit/f01be3c139c85fe92af397f3903d057d7566a5c1))
* **deps:** bump globals from 17.9.0 to 17.10.0 in the production-dependencies group ([#3280](https://github.com/defenseunicorns/pepr/issues/3280)) ([5a24078](https://github.com/defenseunicorns/pepr/commit/5a24078159c2acf1d5bb5280cbac988b8ad5e096))
* **deps:** bump js-yaml ([#3325](https://github.com/defenseunicorns/pepr/issues/3325)) ([58a6df2](https://github.com/defenseunicorns/pepr/commit/58a6df231f6491cebf9bb3bb8df469c6b712fb65))
* **deps:** bump qs from 6.15.2 to 6.16.0 ([#3304](https://github.com/defenseunicorns/pepr/issues/3304)) ([cd90dfa](https://github.com/defenseunicorns/pepr/commit/cd90dfac8633b7c3ac691daf54e92bbcfe7c7ec4))
* **deps:** bump the production-dependencies group with 2 updates ([#3278](https://github.com/defenseunicorns/pepr/issues/3278)) ([20d061d](https://github.com/defenseunicorns/pepr/commit/20d061d35a1d1492753fd7b3950271a5011812a7))
* **deps:** bump the production-dependencies group with 2 updates ([#3319](https://github.com/defenseunicorns/pepr/issues/3319)) ([1f14a91](https://github.com/defenseunicorns/pepr/commit/1f14a9175165e7c66051ae0ce45763b8bcc71c37))
* **docker:** bump defenseunicorns.com/node in / ([#3327](https://github.com/defenseunicorns/pepr/issues/3327)) ([980c26b](https://github.com/defenseunicorns/pepr/commit/980c26bdd9c0b89835a667ae7e66fa0aaeaede77))

## [2.0.0](https://github.com/defenseunicorns/pepr/compare/v1.3.0...v2.0.0) (2026-08-12)


### ⚠ BREAKING CHANGES

* remove pepr format ([#3176](https://github.com/defenseunicorns/pepr/issues/3176))

### Features

* expose all probe properties with Kubernetes defaults ([#3247](https://github.com/defenseunicorns/pepr/issues/3247)) ([af340a7](https://github.com/defenseunicorns/pepr/commit/af340a73f7b6943e305ddff1cb50a37ed6d5437d))


### Bug Fixes

* clarify that --registry-info supports bare hostnames ([#3196](https://github.com/defenseunicorns/pepr/issues/3196)) ([ba0fae9](https://github.com/defenseunicorns/pepr/commit/ba0fae9a41a473af0b53158f606405ca2f98c852))
* remove pepr format ([#3176](https://github.com/defenseunicorns/pepr/issues/3176)) ([d77e288](https://github.com/defenseunicorns/pepr/commit/d77e288448cbe36173cf165f7d158338b7658694))


### Documentation

* add doctest for helm chart values ([#3253](https://github.com/defenseunicorns/pepr/issues/3253)) ([33bb9a4](https://github.com/defenseunicorns/pepr/commit/33bb9a4a3a56dbc05ac629f2ff1350013a028635))


### Dependencies

* bump actions/checkout from 7.0.0 to 7.0.1 ([#3228](https://github.com/defenseunicorns/pepr/issues/3228)) ([0ccf801](https://github.com/defenseunicorns/pepr/commit/0ccf801f1ab807c5908f109991f14ad0e5fbcb82))
* bump actions/setup-node from 6.4.0 to 7.0.0 ([#3220](https://github.com/defenseunicorns/pepr/issues/3220)) ([040e19e](https://github.com/defenseunicorns/pepr/commit/040e19e43fccf850ec970e56f65c73a5c5fb4227))
* bump azure/setup-helm from 5.0.0 to 5.0.1 ([#3204](https://github.com/defenseunicorns/pepr/issues/3204)) ([8b05966](https://github.com/defenseunicorns/pepr/commit/8b0596665a2bc97be48aee386c5223a63520a471))
* bump docker/login-action from 4.4.0 to 4.5.0 ([#3243](https://github.com/defenseunicorns/pepr/issues/3243)) ([e13d502](https://github.com/defenseunicorns/pepr/commit/e13d502c79dad3c55c639be80ad6c3515f48801d))
* bump docker/login-action from 4.5.0 to 4.5.1 ([#3246](https://github.com/defenseunicorns/pepr/issues/3246)) ([241afa2](https://github.com/defenseunicorns/pepr/commit/241afa222c236449882950e971a5eb6cc4a56b31))
* bump docker/login-action from 4.5.1 to 4.5.2 ([#3251](https://github.com/defenseunicorns/pepr/issues/3251)) ([720e8fc](https://github.com/defenseunicorns/pepr/commit/720e8fcb21324334522ba8da175a49d40b5b567c))
* bump docker/login-action from 4.5.2 to 4.6.0 ([#3270](https://github.com/defenseunicorns/pepr/issues/3270)) ([ce6e4e8](https://github.com/defenseunicorns/pepr/commit/ce6e4e81b0d4d31ed8d38e430edc9b2244ba8b54))
* bump docker/setup-buildx-action from 4.0.0 to 4.2.0 ([#3221](https://github.com/defenseunicorns/pepr/issues/3221)) ([461417b](https://github.com/defenseunicorns/pepr/commit/461417bf5af267b102e3c6193231cb5d95e6008a))
* bump dorny/paths-filter from 4.0.1 to 4.0.2 ([#3183](https://github.com/defenseunicorns/pepr/issues/3183)) ([23b5606](https://github.com/defenseunicorns/pepr/commit/23b5606385e83b2285f9a71db5661dc8dfacdf59))
* bump github/codeql-action/analyze from 4.37.0 to 4.37.1 ([#3225](https://github.com/defenseunicorns/pepr/issues/3225)) ([537317e](https://github.com/defenseunicorns/pepr/commit/537317e04a113699bd1420f211ee2f5f5566e83e))
* bump github/codeql-action/analyze from 4.37.1 to 4.37.3 ([#3241](https://github.com/defenseunicorns/pepr/issues/3241)) ([d0b660d](https://github.com/defenseunicorns/pepr/commit/d0b660d5778586f22aa39b96bdc7fff4a25a9e92))
* bump github/codeql-action/analyze from 4.37.3 to 4.37.4 ([#3256](https://github.com/defenseunicorns/pepr/issues/3256)) ([95f5fa6](https://github.com/defenseunicorns/pepr/commit/95f5fa62d87621aed8db9040bb843bcaba735df6))
* bump github/codeql-action/autobuild from 4.37.0 to 4.37.1 ([#3224](https://github.com/defenseunicorns/pepr/issues/3224)) ([d6fc63b](https://github.com/defenseunicorns/pepr/commit/d6fc63bf1e9be8d037a549c20f48ccc14d8cfbb0))
* bump github/codeql-action/autobuild from 4.37.1 to 4.37.3 ([#3240](https://github.com/defenseunicorns/pepr/issues/3240)) ([96f5766](https://github.com/defenseunicorns/pepr/commit/96f5766feccab1b8f8a7cb72354bc230714de618))
* bump github/codeql-action/autobuild from 4.37.3 to 4.37.4 ([#3258](https://github.com/defenseunicorns/pepr/issues/3258)) ([991cfeb](https://github.com/defenseunicorns/pepr/commit/991cfeb4b8e0617ef7364ffb2d3bb4b99219e187))
* bump github/codeql-action/init from 4.37.0 to 4.37.1 ([#3226](https://github.com/defenseunicorns/pepr/issues/3226)) ([4e9f407](https://github.com/defenseunicorns/pepr/commit/4e9f407c0975ddc3e572b8b5d0a986caef144799))
* bump github/codeql-action/init from 4.37.1 to 4.37.3 ([#3239](https://github.com/defenseunicorns/pepr/issues/3239)) ([ff91783](https://github.com/defenseunicorns/pepr/commit/ff917834d74274cdf5c506ff6fc4bbe2451d36f8))
* bump github/codeql-action/init from 4.37.3 to 4.37.4 ([#3259](https://github.com/defenseunicorns/pepr/issues/3259)) ([1f00636](https://github.com/defenseunicorns/pepr/commit/1f00636dbff82baecdc602c89d8b34982406275a))
* bump github/codeql-action/upload-sarif from 4.35.5 to 4.37.1 ([#3227](https://github.com/defenseunicorns/pepr/issues/3227)) ([0f85662](https://github.com/defenseunicorns/pepr/commit/0f8566296061a6a71f5debd0577ea637fd1f2b30))
* bump github/codeql-action/upload-sarif from 4.37.1 to 4.37.3 ([#3238](https://github.com/defenseunicorns/pepr/issues/3238)) ([1e962e7](https://github.com/defenseunicorns/pepr/commit/1e962e773369cf3bb017521ae8a814e2b32ca110))
* bump github/codeql-action/upload-sarif from 4.37.3 to 4.37.4 ([#3257](https://github.com/defenseunicorns/pepr/issues/3257)) ([77204a0](https://github.com/defenseunicorns/pepr/commit/77204a060a584d330abe99b01650c5116adf6ace))
* bump ossf/scorecard-action from 2.4.3 to 2.4.4 ([#3242](https://github.com/defenseunicorns/pepr/issues/3242)) ([af30e2d](https://github.com/defenseunicorns/pepr/commit/af30e2d38f5898f251278020a77e8528e009482c))
* bump slsa-framework/slsa-github-generator/actions/nodejs/publish from 4d014fae4dbd39eb09e8d40348b73db095e6ba9a to bb91a05077afa6601a3d7538c4cbbdbf0abe7ed9 ([#3264](https://github.com/defenseunicorns/pepr/issues/3264)) ([473b1d0](https://github.com/defenseunicorns/pepr/commit/473b1d080d48f7f846aab95c6c89027f7c4a3c7c))
* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#3273](https://github.com/defenseunicorns/pepr/issues/3273)) ([03da6bf](https://github.com/defenseunicorns/pepr/commit/03da6bf25c175569a69a9855707248510bbbf2cd))
* bump the codeql-action group with 4 updates ([#3272](https://github.com/defenseunicorns/pepr/issues/3272)) ([576fecf](https://github.com/defenseunicorns/pepr/commit/576fecf0f337100a351133b31d41401c3827278c))
* bump trufflesecurity/trufflehog from 3.95.8 to 3.95.9 ([#3206](https://github.com/defenseunicorns/pepr/issues/3206)) ([b9feb1d](https://github.com/defenseunicorns/pepr/commit/b9feb1d6b611209d539fa300576773a963487a67))
* bump trufflesecurity/trufflehog from 3.95.9 to 3.96.0 ([#3245](https://github.com/defenseunicorns/pepr/issues/3245)) ([1c06ee6](https://github.com/defenseunicorns/pepr/commit/1c06ee6ed788b2fb323ee0e790cf696f3e139037))
* **deps-dev:** bump fast-uri from 3.1.4 to 3.1.5 ([#3255](https://github.com/defenseunicorns/pepr/issues/3255)) ([f4653d3](https://github.com/defenseunicorns/pepr/commit/f4653d31469bc78d461716c1299916fa33a13e2b))
* **deps-dev:** bump js-yaml from 4.3.0 to 5.2.1 ([#3188](https://github.com/defenseunicorns/pepr/issues/3188)) ([6ccb08f](https://github.com/defenseunicorns/pepr/commit/6ccb08fdff5b178e2d63d57e65932b31f82c25b6))
* **deps-dev:** bump js-yaml from 5.2.1 to 5.2.2 ([#3229](https://github.com/defenseunicorns/pepr/issues/3229)) ([2a50a01](https://github.com/defenseunicorns/pepr/commit/2a50a0176ea8e70798591b198b8bee901b9516ab))
* **deps-dev:** bump postcss from 8.5.19 to 8.5.26 ([#3260](https://github.com/defenseunicorns/pepr/issues/3260)) ([08d75bb](https://github.com/defenseunicorns/pepr/commit/08d75bbcbc076d310e9a4ee08d27cfed9cb785ca))
* **deps-dev:** bump prettier from 3.8.3 to 3.9.6 in the development-dependencies group ([#3249](https://github.com/defenseunicorns/pepr/issues/3249)) ([1ee49e7](https://github.com/defenseunicorns/pepr/commit/1ee49e76b0723b2b7acfffb2eed31e198679e2ba))
* **deps-dev:** bump the development-dependencies group across 1 directory with 3 updates ([#3271](https://github.com/defenseunicorns/pepr/issues/3271)) ([6e53c98](https://github.com/defenseunicorns/pepr/commit/6e53c980d86ed3fb4dfc2c48da3b6d7ff888d53f))
* **deps-dev:** bump undici from 8.7.0 to 8.8.0 in the development-dependencies group ([#3232](https://github.com/defenseunicorns/pepr/issues/3232)) ([9ce91d1](https://github.com/defenseunicorns/pepr/commit/9ce91d1baa34b6598d5966c2d36984fccc148c14))
* **deps-dev:** bump undici from 8.8.0 to 8.9.0 in the development-dependencies group ([#3244](https://github.com/defenseunicorns/pepr/issues/3244)) ([175f5ec](https://github.com/defenseunicorns/pepr/commit/175f5ec60bad0e21ddd43ac7abded45328469a07))
* **deps:** bump brace-expansion from 5.0.7 to 5.0.9 ([#3230](https://github.com/defenseunicorns/pepr/issues/3230)) ([7120d03](https://github.com/defenseunicorns/pepr/commit/7120d0330f9b5b00745dd7d76e9e09555bf01bb3))
* **deps:** bump commander from 14.0.3 to 15.0.0 ([#3186](https://github.com/defenseunicorns/pepr/issues/3186)) ([33b2f11](https://github.com/defenseunicorns/pepr/commit/33b2f11f78a45281af0ce503a573f6418e893e2e))
* **deps:** bump esbuild from 0.28.0 to 0.28.1 ([#3216](https://github.com/defenseunicorns/pepr/issues/3216)) ([7087ccb](https://github.com/defenseunicorns/pepr/commit/7087ccb497bc07430f295531bb50aed05cebcdd8))
* **deps:** bump globals from 17.0.0 to 17.8.0 in the production-dependencies group ([#3248](https://github.com/defenseunicorns/pepr/issues/3248)) ([d22a463](https://github.com/defenseunicorns/pepr/commit/d22a463e85e5025f3f69dd87e5808763d51dc04c))
* **deps:** bump ip-address from 10.2.0 to 10.4.0 ([#3252](https://github.com/defenseunicorns/pepr/issues/3252)) ([f06359a](https://github.com/defenseunicorns/pepr/commit/f06359a3c7296f3ccc5841d98d724108f9f4d3ec))
* **deps:** bump quicktype-core from 23.3.23 to 26.0.0 ([#3233](https://github.com/defenseunicorns/pepr/issues/3233)) ([cd04379](https://github.com/defenseunicorns/pepr/commit/cd043795da0cf59d2ea9673f18015d5293ad9d4e))
* **deps:** bump the production-dependencies group across 1 directory with 3 updates ([#3200](https://github.com/defenseunicorns/pepr/issues/3200)) ([1ec9692](https://github.com/defenseunicorns/pepr/commit/1ec96929d2bc3295867c1a001ccf230b7d5e122f))
* **deps:** bump the production-dependencies group across 1 directory with 3 updates ([#3265](https://github.com/defenseunicorns/pepr/issues/3265)) ([d4b26f1](https://github.com/defenseunicorns/pepr/commit/d4b26f149f01cecd7bc367aa6637c4a090ca2afd))
* **deps:** bump the production-dependencies group with 2 updates ([#3231](https://github.com/defenseunicorns/pepr/issues/3231)) ([b5539ff](https://github.com/defenseunicorns/pepr/commit/b5539ffbefa0bca2f41908f7a61a7db2bf96f438))

## [1.3.0](https://github.com/defenseunicorns/pepr/compare/v1.2.2...v1.3.0) (2026-07-22)


### Features

* add configurable/overridable startup probes to deployments ([#3192](https://github.com/defenseunicorns/pepr/issues/3192)) ([a36402c](https://github.com/defenseunicorns/pepr/commit/a36402c83cbed5ab6280cbe136c9ed2238b5832d))


### Bug Fixes

* **ci:** exclude generated CHANGELOG.md from markdownlint ([#3215](https://github.com/defenseunicorns/pepr/issues/3215)) ([7bdea92](https://github.com/defenseunicorns/pepr/commit/7bdea9258be1f5e57bf3a60536b6108fa5cbc252))
* pin @types/node and add fast-uri override for CVE remediation ([#3210](https://github.com/defenseunicorns/pepr/issues/3210)) ([24bdee1](https://github.com/defenseunicorns/pepr/commit/24bdee1cb4790ddb83c00b8c396073f83fce0f42))


### Dependencies

* bump actions/checkout from 6.0.2 to 7.0.0 ([#3190](https://github.com/defenseunicorns/pepr/issues/3190)) ([ebeae29](https://github.com/defenseunicorns/pepr/commit/ebeae2986ee91a7dde585c927dd6e4ec84f87501))
* bump actions/create-github-app-token from 3.1.1 to 3.2.0 ([#3128](https://github.com/defenseunicorns/pepr/issues/3128)) ([343086c](https://github.com/defenseunicorns/pepr/commit/343086cb6495ae5e90715b3e4cd6edafd372a6b2))
* bump actions/dependency-review-action from 4.9.0 to 5.0.0 ([#3125](https://github.com/defenseunicorns/pepr/issues/3125)) ([7464a51](https://github.com/defenseunicorns/pepr/commit/7464a51147fe71234621fe2c77068cb597765461))
* bump codecov/codecov-action from 6.0.0 to 7.0.0 ([#3207](https://github.com/defenseunicorns/pepr/issues/3207)) ([bdbf44e](https://github.com/defenseunicorns/pepr/commit/bdbf44ea226dbbeac9985662ccbb812077fdf662))
* bump docker/login-action from 4.1.0 to 4.4.0 ([#3191](https://github.com/defenseunicorns/pepr/issues/3191)) ([df4aeb3](https://github.com/defenseunicorns/pepr/commit/df4aeb38285bfde8461bdf28e19324078a9585de))
* bump dorny/paths-filter from 3.0.3 to 4.0.1 ([#3149](https://github.com/defenseunicorns/pepr/issues/3149)) ([f6f6b22](https://github.com/defenseunicorns/pepr/commit/f6f6b22a8d6927ae949742e7904f42dbb40ad68a))
* bump github/codeql-action/autobuild from 4.35.5 to 4.37.0 ([#3189](https://github.com/defenseunicorns/pepr/issues/3189)) ([30928b6](https://github.com/defenseunicorns/pepr/commit/30928b6b8632feb1c2a31d4bb3d9f43b1a5da4f3))
* bump github/codeql-action/init from 4.35.5 to 4.37.0 ([#3205](https://github.com/defenseunicorns/pepr/issues/3205)) ([4d4e92f](https://github.com/defenseunicorns/pepr/commit/4d4e92faa1cc04adbda9b5a6fb572ffda25d19c5))
* bump peter-murray/workflow-application-token-action from 4.0.1 to 5.1.0 ([#3185](https://github.com/defenseunicorns/pepr/issues/3185)) ([9954e0a](https://github.com/defenseunicorns/pepr/commit/9954e0a7c38fb9a929fc933f663e6086d6ef1e7d))
* bump step-security/harden-runner from 2.19.3 to 2.20.0 ([#3169](https://github.com/defenseunicorns/pepr/issues/3169)) ([5e02544](https://github.com/defenseunicorns/pepr/commit/5e02544e8fa7aa2d707d9944f868513a907dd10d))
* bump trufflesecurity/trufflehog from 3.95.2 to 3.95.8 ([#3170](https://github.com/defenseunicorns/pepr/issues/3170)) ([214d943](https://github.com/defenseunicorns/pepr/commit/214d943d3dd0cf12b08af231d683f9ecc97a2ee8))
* **deps-dev:** bump the development-dependencies group across 1 directory with 2 updates ([#3199](https://github.com/defenseunicorns/pepr/issues/3199)) ([5f35a6b](https://github.com/defenseunicorns/pepr/commit/5f35a6b86c5d62684c6bf7ac9d1e126f5bc6c602))
* **deps-dev:** bump the development-dependencies group across 1 directory with 7 updates ([#3177](https://github.com/defenseunicorns/pepr/issues/3177)) ([5736fe7](https://github.com/defenseunicorns/pepr/commit/5736fe74d2c7b9b8b59cca6d9a5b377b57d78668))
* **deps-dev:** bump undici from 7.24.2 to 7.28.0 ([#3163](https://github.com/defenseunicorns/pepr/issues/3163)) ([9f49977](https://github.com/defenseunicorns/pepr/commit/9f4997760951098cbb19d0fc4c7d702d40ccc36e))
* **deps-dev:** bump undici from 7.28.0 to 8.7.0 ([#3138](https://github.com/defenseunicorns/pepr/issues/3138)) ([4eb03e7](https://github.com/defenseunicorns/pepr/commit/4eb03e728670a2a15b7ba7fcbe27d5ae742b1ceb))
* **deps:** bump body-parser from 2.2.1 to 2.3.0 ([#3202](https://github.com/defenseunicorns/pepr/issues/3202)) ([98d53ff](https://github.com/defenseunicorns/pepr/commit/98d53ff562c2dc36eb38dfcc276c9d619385632b))
* **deps:** bump brace-expansion from 5.0.6 to 5.0.7 ([#3201](https://github.com/defenseunicorns/pepr/issues/3201)) ([d450293](https://github.com/defenseunicorns/pepr/commit/d450293239af5f6193adcb2265c700f9e2f22239))
* **deps:** bump the production-dependencies group across 1 directory with 4 updates ([#3181](https://github.com/defenseunicorns/pepr/issues/3181)) ([f05c978](https://github.com/defenseunicorns/pepr/commit/f05c978ff943f425676fc767a5b13cc807e8baab))
* **deps:** bump ws from 8.18.3 to 8.21.1 ([#3130](https://github.com/defenseunicorns/pepr/issues/3130)) ([f70d896](https://github.com/defenseunicorns/pepr/commit/f70d8967607fa1412f35f1e51c7b0957a747899c))

## [1.2.2](https://github.com/defenseunicorns/pepr/compare/v1.2.1...v1.2.2) (2026-06-18)

### Dependencies

* bump actions/setup-node from 6.3.0 to 6.4.0 ([#3131](https://github.com/defenseunicorns/pepr/issues/3131)) ([8b958fb](https://github.com/defenseunicorns/pepr/commit/8b958fbf126370ff645123dc824807ddfcf237f4))
* bump chainguard node images from 24 to 26 and suppress irrelevant grype findings ([#3166](https://github.com/defenseunicorns/pepr/issues/3166)) ([4491fc1](https://github.com/defenseunicorns/pepr/commit/4491fc1f8639a76ac2259213693f093d7d4d2ba4))
* **deps-dev:** bump js-yaml from 4.1.1 to 4.2.0 ([#3164](https://github.com/defenseunicorns/pepr/issues/3164)) ([8505f94](https://github.com/defenseunicorns/pepr/commit/8505f945fcc228cf846918e54b6de30d85b618f1))
* **deps-dev:** bump vite from 8.0.14 to 8.0.16 ([#3161](https://github.com/defenseunicorns/pepr/issues/3161)) ([34b9baf](https://github.com/defenseunicorns/pepr/commit/34b9bafe6d134fdec877415d4ccca1fc74eb2d56))
* **deps:** bump form-data from 4.0.4 to 4.0.6 ([#3165](https://github.com/defenseunicorns/pepr/issues/3165)) ([b8d73bc](https://github.com/defenseunicorns/pepr/commit/b8d73bcfa3d603eb2d71a65d651a9fc74dc1eec8))

## [1.2.1](https://github.com/defenseunicorns/pepr/compare/v1.2.0...v1.2.1) (2026-06-01)

### Bug Fixes

* **ci:** point peer-deps-update at the App secrets that actually exist ([#3152](https://github.com/defenseunicorns/pepr/issues/3152)) ([da7a107](https://github.com/defenseunicorns/pepr/commit/da7a1077d9303a99fa1d9485be35ae1f8c2f8fee))
* **ci:** use app-token auth in peer-deps-update workflow ([#3151](https://github.com/defenseunicorns/pepr/issues/3151)) ([029e5e3](https://github.com/defenseunicorns/pepr/commit/029e5e3ef28444283967d5403b2bcd7fcdaf4bad))

### Dependencies

* bump @commitlint/config-conventional from 20.5.0 to 21.0.1 ([#3139](https://github.com/defenseunicorns/pepr/issues/3139)) ([f8b1aab](https://github.com/defenseunicorns/pepr/commit/f8b1aab910111462a819518a096e0e016a6ceacc))
* bump github/codeql-action from 4.35.3 to 4.35.5 ([#3145](https://github.com/defenseunicorns/pepr/issues/3145)) ([1c148c3](https://github.com/defenseunicorns/pepr/commit/1c148c3cf0bfe7b95e48eb30b20cb4087dcb1d8e))
* bump step-security/harden-runner from 2.19.1 to 2.19.3 ([#3146](https://github.com/defenseunicorns/pepr/issues/3146)) ([c5a56f8](https://github.com/defenseunicorns/pepr/commit/c5a56f8f4fb2832796fb3efe19128becffd3c924))
* **deps-dev:** bump @commitlint/cli from 20.5.0 to 21.0.1 ([#3147](https://github.com/defenseunicorns/pepr/issues/3147)) ([393b400](https://github.com/defenseunicorns/pepr/commit/393b4009e2f7cb93bff9c0cff167b1a0ffe8d5e0))
* **deps-dev:** bump the development-dependencies group across 1 directory with 2 updates ([#3137](https://github.com/defenseunicorns/pepr/issues/3137)) ([6512f52](https://github.com/defenseunicorns/pepr/commit/6512f529b1d1d96405283b4e85d4ad5af6bba944))
* **deps-dev:** bump the development-dependencies group across 1 directory with 4 updates ([#3150](https://github.com/defenseunicorns/pepr/issues/3150)) ([db2eac7](https://github.com/defenseunicorns/pepr/commit/db2eac7e00d61ac1472ee54cdd252172ad2460f9))
* **deps:** bump qs from 6.15.0 to 6.15.2 ([#3144](https://github.com/defenseunicorns/pepr/issues/3144)) ([7b7d7c9](https://github.com/defenseunicorns/pepr/commit/7b7d7c978aa3d03c25478fbe57a8417c67e6f0c7))
* **deps:** bump the production-dependencies group across 1 directory with 2 updates ([#3148](https://github.com/defenseunicorns/pepr/issues/3148)) ([5285d12](https://github.com/defenseunicorns/pepr/commit/5285d12d726a645ce10a6babe81b59c8f2c2ad58))
