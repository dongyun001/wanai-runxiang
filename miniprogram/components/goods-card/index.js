Component({
  properties: {
    goods: {
      type: Object,
      value: {},
    },
  },

  methods: {
    onTap() {
      this.triggerEvent('select', { id: this.data.goods.id });
    },
  },
});
