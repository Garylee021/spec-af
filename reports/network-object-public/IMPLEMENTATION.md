# Implementation

Implement the semantic contracts in `spec/` and map their route, API and UI IDs in a
target Binding Manifest for the evaluator. Use `binding.template.yaml` as the list
of IDs. In `spec/bindings/target.binding.yaml`, set `version: 1`, fill `routes` and
`apis`, and map the template's `anchors` to the runtime's `targets` field. Add
interaction recipes and any visual or probe bindings required for the target.
A leaf's visual fidelity comes from its
`fidelity_tier` in the feature graph. L1 pages carry visual and component profiles.
L2 and L3 pages reuse the project theme.

本包缺少已审查并获准分发的参考截图。请先补齐需要实施的页面的参考图。
