import vuetify from 'eslint-config-vuetify'

export default {
    ...vuetify({ts: true}),
    rules: {
        "vue/html-self-closing": ["off"],
        "vue/max-attributes-per-line": ["off"],
        "vue/multi-word-component-names": "off",
        "@typescript-eslint/no-explicit-any": "off",
        "vue/singleline-html-element-content-newline": "off",
        "vue/multiline-html-element-content-newline": "off",
        "vue/html-indent": "off",
        "vue/v-slot-style": "off",
        "vue/attribute-hyphenation": "off",
        "vue/html-closing-bracket-newline": "off",
        "vue/v-on-event-hyphenation": "off",
    }
}
