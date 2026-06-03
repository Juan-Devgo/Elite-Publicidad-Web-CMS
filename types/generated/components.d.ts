import type { Schema, Struct } from '@strapi/strapi';

export interface ComponentsParrafoFooter extends Struct.ComponentSchema {
  collectionName: 'components_components_parrafo_footers';
  info: {
    displayName: 'parrafo footer';
  };
  attributes: {
    contenido: Schema.Attribute.Blocks;
    titulo: Schema.Attribute.String;
  };
}

export interface ComponentsRedes extends Struct.ComponentSchema {
  collectionName: 'components_components_redes';
  info: {
    displayName: 'redes';
  };
  attributes: {
    href: Schema.Attribute.String;
    icono: Schema.Attribute.Media<'images' | 'files'>;
    nombre: Schema.Attribute.String;
  };
}

export interface ComponentsTelefonos extends Struct.ComponentSchema {
  collectionName: 'components_components_telefonos';
  info: {
    displayName: 'telefonos';
    icon: 'phone';
  };
  attributes: {
    telefono: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UiBoton extends Struct.ComponentSchema {
  collectionName: 'components_ui_botons';
  info: {
    displayName: 'boton';
    icon: 'cursor';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String;
    nuevaPestania: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface UiLinkPagina extends Struct.ComponentSchema {
  collectionName: 'components_ui_link_paginas';
  info: {
    displayName: 'link pagina';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String;
    nombre: Schema.Attribute.String;
    subpaginas: Schema.Attribute.Component<'ui.link-subpaginas', true>;
  };
}

export interface UiLinkSubpaginas extends Struct.ComponentSchema {
  collectionName: 'components_ui_link_subpaginas';
  info: {
    displayName: 'link subpaginas';
  };
  attributes: {
    href: Schema.Attribute.String;
    nombre: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'components.parrafo-footer': ComponentsParrafoFooter;
      'components.redes': ComponentsRedes;
      'components.telefonos': ComponentsTelefonos;
      'ui.boton': UiBoton;
      'ui.link-pagina': UiLinkPagina;
      'ui.link-subpaginas': UiLinkSubpaginas;
    }
  }
}
