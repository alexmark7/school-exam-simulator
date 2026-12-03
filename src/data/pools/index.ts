import { pro1Templates, web1Templates } from '../generators';
import { pool as javaExceptions } from './java/26-exceptions';
import { pool as p_java_06_numbers } from './java/06-numbers';
import { pool as p_java_01_main_method } from './java/01-main-method';
import { pool as p_java_02_classes } from './java/02-classes';
import { pool as p_java_03_commands } from './java/03-commands';
import { pool as p_java_04_variables } from './java/04-variables';
import { pool as p_java_05_naming } from './java/05-naming';
import { pool as p_java_07_casting } from './java/07-casting';
import { pool as p_java_08_escape_characters } from './java/08-escape-characters';
import { pool as p_java_09_equality_operators } from './java/09-equality-operators';
import { pool as p_java_10_relational_operators } from './java/10-relational-operators';
import { pool as p_java_11_bitwise_and_boolean_operators } from './java/11-bitwise-and-boolean-operators';
import { pool as p_java_12_declaration_and_assignment } from './java/12-declaration-and-assignment';
import { pool as p_java_13_string_methods } from './java/13-string-methods';
import { pool as p_java_14_if_statements } from './java/14-if-statements';
import { pool as p_java_15_ternary_operator } from './java/15-ternary-operator';
import { pool as p_java_16_enums } from './java/16-enums';
import { pool as p_java_17_switch_cases } from './java/17-switch-cases';
import { pool as p_java_18_while_loops } from './java/18-while-loops';
import { pool as p_java_19_for_loop } from './java/19-for-loop';
import { pool as p_java_20_nested_loops } from './java/20-nested-loops';
import { pool as p_java_21_loops } from './java/21-loops';
import { pool as p_java_22_incrementing_and_decrementing } from './java/22-incrementing-and-decrementing';
import { pool as p_java_23_arrays } from './java/23-arrays';
import { pool as p_java_24_records } from './java/24-records';
import { pool as p_java_25_arraylists } from './java/25-arraylists';
import { pool as p_java_27_objects } from './java/27-objects';
import { pool as p_java_28_uml_unified_modeling_language } from './java/28-uml-unified-modeling-language';
import { pool as p_java_29_relationships } from './java/29-relationships';
import { pool as p_java_30_inheritance } from './java/30-inheritance';
import { pool as p_java_31_abstract_classes_interfaces } from './java/31-abstract-classes-interfaces';
import { pool as p_java_32_lambda_expressions } from './java/32-lambda-expressions';
import { pool as p_java_33_streams } from './java/33-streams';
import { pool as p_java_34_javadoc } from './java/34-javadoc';
import { pool as p_css_23_design_systems } from './css/23-design-systems';
import { pool as p_css_25_usability_testing } from './css/25-usability-testing';
import { pool as p_css_02_selectors } from './css/02-selectors';
import { pool as p_css_04_units } from './css/04-units';
import { pool as p_css_06_display } from './css/06-display';
import { pool as p_css_08_typography } from './css/08-typography';
import { pool as p_css_09_color_contrast } from './css/09-color-contrast';
import { pool as p_css_10_flexbox } from './css/10-flexbox';
import { pool as p_css_11_grid } from './css/11-grid';
import { pool as p_css_12_positioning } from './css/12-positioning';
import { pool as p_css_13_stacking_context } from './css/13-stacking-context';
import { pool as p_css_14_custom_properties } from './css/14-custom-properties';
import { pool as p_css_15_media_queries } from './css/15-media-queries';
import { pool as p_css_16_responsive_web_design } from './css/16-responsive-web-design';
import { pool as p_css_17_design_introduction } from './css/17-design-introduction';
import { pool as p_css_18_ux_and_ui } from './css/18-ux-and-ui';
import { pool as p_css_19_wireframes_and_prototypes } from './css/19-wireframes-and-prototypes';
import { pool as p_css_20_navigation_bar } from './css/20-navigation-bar';
import { pool as p_css_21_form_styling } from './css/21-form-styling';
import { pool as p_css_22_transitions_and_animations } from './css/22-transitions-and-animations';
import { pool as p_html_01_infrastructure } from './html/01-infrastructure';
import { pool as p_html_02_request_lifecycle } from './html/02-request-lifecycle';
import { pool as p_html_03_setup_and_file_organization } from './html/03-setup-and-file-organization';
import { pool as p_html_04_basics } from './html/04-basics';
import { pool as p_html_05_document_structure } from './html/05-document-structure';
import { pool as p_html_06_validation } from './html/06-validation';
import { pool as p_html_07_text_and_semantics } from './html/07-text-and-semantics';
import { pool as p_html_08_lists } from './html/08-lists';
import { pool as p_html_09_links } from './html/09-links';
import { pool as p_html_10_images } from './html/10-images';
import { pool as p_html_11_tables } from './html/11-tables';
import { pool as p_html_12_document_structuring } from './html/12-document-structuring';
import { pool as p_html_13_accessibility } from './html/13-accessibility';
import { pool as p_html_14_accessible_links_and_images } from './html/14-accessible-links-and-images';
import { pool as p_html_15_keyboard_and_focus } from './html/15-keyboard-and-focus';
import { pool as p_html_16_skip_links } from './html/16-skip-links';
import { pool as p_html_17_forms } from './html/17-forms';
import { pool as p_html_18_form_controls } from './html/18-form-controls';
import { pool as p_html_19_form_validation } from './html/19-form-validation';
import { pool as p_html_20_form_submission } from './html/20-form-submission';
import { pool as p_html_21_aria } from './html/21-aria';
import { pool as p_html_22_accessibility_audits } from './html/22-accessibility-audits';
import { pool as p_html_23_hosting_with_github_pages } from './html/23-hosting-with-github-pages';
import { pool as p_js_01_introduction } from './js/01-introduction';
import { pool as p_js_02_browser_developer_tools } from './js/02-browser-developer-tools';
import { pool as p_js_03_basics } from './js/03-basics';
import { pool as p_js_04_variables } from './js/04-variables';
import { pool as p_js_05_data_types } from './js/05-data-types';
import { pool as p_js_06_equality } from './js/06-equality';
import { pool as p_js_07_conditionals } from './js/07-conditionals';
import { pool as p_js_08_functions } from './js/08-functions';
import { pool as p_js_09_arrays } from './js/09-arrays';
import { pool as p_js_10_objects } from './js/10-objects';
import { pool as p_js_11_loops } from './js/11-loops';
import { pool as p_js_12_scope } from './js/12-scope';
import { pool as p_js_13_null_and_undefined } from './js/13-null-and-undefined';
import { pool as p_js_14_strings } from './js/14-strings';
import { pool as p_js_15_numbers_and_math } from './js/15-numbers-and-math';
import { pool as p_js_16_debugging } from './js/16-debugging';
import { pool as p_js_17_recursion } from './js/17-recursion';
import { pool as p_js_18_dates } from './js/18-dates';
import { pool as p_js_19_regular_expressions } from './js/19-regular-expressions';
import { pool as p_js_20_json } from './js/20-json';
import { pool as p_js_21_browser_apis_overview } from './js/21-browser-apis-overview';
import { pool as p_js_22_dom } from './js/22-dom';
import { pool as p_js_23_events } from './js/23-events';
import { pool as p_js_24_http_basics } from './js/24-http-basics';
import { pool as p_js_26_promises } from './js/26-promises';
import { pool as p_js_28_fetch_api } from './js/28-fetch-api';
import { pool as p_js_30_consuming_web_apis } from './js/30-consuming-web-apis';
import { pool as p_js_25_storage_api } from './js/25-storage-api';
import { pool as p_js_27_async_and_await } from './js/27-async-and-await';
import { pool as p_js_29_timing_functions } from './js/29-timing-functions';
import { pool as p_css_24_heuristic_evaluation } from './css/24-heuristic-evaluation';
import { pool as p_css_01_basics } from './css/01-basics';
import { pool as p_css_03_cascade_and_specificity } from './css/03-cascade-and-specificity';
import { pool as p_css_05_box_model } from './css/05-box-model';
import { pool as p_css_07_colors } from './css/07-colors';
import type { NotePool } from './types';

export type { NotePool, NoteManifestEntry, T } from './types';

const registeredPools: NotePool[] = [
  javaExceptions,
  p_java_06_numbers,
  p_java_01_main_method,
  p_java_02_classes,
  p_java_03_commands,
  p_java_04_variables,
  p_java_05_naming,
  p_java_07_casting,
  p_java_08_escape_characters,
  p_java_09_equality_operators,
  p_java_10_relational_operators,
  p_java_11_bitwise_and_boolean_operators,
  p_java_12_declaration_and_assignment,
  p_java_13_string_methods,
  p_java_14_if_statements,
  p_java_15_ternary_operator,
  p_java_16_enums,
  p_java_17_switch_cases,
  p_java_18_while_loops,
  p_java_19_for_loop,
  p_java_20_nested_loops,
  p_java_21_loops,
  p_java_22_incrementing_and_decrementing,
  p_java_23_arrays,
  p_java_24_records,
  p_java_25_arraylists,
  p_java_27_objects,
  p_java_28_uml_unified_modeling_language,
  p_java_29_relationships,
  p_java_30_inheritance,
  p_java_31_abstract_classes_interfaces,
  p_java_32_lambda_expressions,
  p_java_33_streams,
  p_java_34_javadoc,
  p_css_23_design_systems,
  p_css_25_usability_testing,
  p_css_02_selectors,
  p_css_04_units,
  p_css_06_display,
  p_css_08_typography,
  p_css_09_color_contrast,
  p_css_10_flexbox,
  p_css_11_grid,
  p_css_12_positioning,
  p_css_13_stacking_context,
  p_css_14_custom_properties,
  p_css_15_media_queries,
  p_css_16_responsive_web_design,
  p_css_17_design_introduction,
  p_css_18_ux_and_ui,
  p_css_19_wireframes_and_prototypes,
  p_css_20_navigation_bar,
  p_css_21_form_styling,
  p_css_22_transitions_and_animations,
  p_html_01_infrastructure,
  p_html_02_request_lifecycle,
  p_html_03_setup_and_file_organization,
  p_html_04_basics,
  p_html_05_document_structure,
  p_html_06_validation,
  p_html_07_text_and_semantics,
  p_html_08_lists,
  p_html_09_links,
  p_html_10_images,
  p_html_11_tables,
  p_html_12_document_structuring,
  p_html_13_accessibility,
  p_html_14_accessible_links_and_images,
  p_html_15_keyboard_and_focus,
  p_html_16_skip_links,
  p_html_17_forms,
  p_html_18_form_controls,
  p_html_19_form_validation,
  p_html_20_form_submission,
  p_html_21_aria,
  p_html_22_accessibility_audits,
  p_html_23_hosting_with_github_pages,
  p_js_01_introduction,
  p_js_02_browser_developer_tools,
  p_js_03_basics,
  p_js_04_variables,
  p_js_05_data_types,
  p_js_06_equality,
  p_js_07_conditionals,
  p_js_08_functions,
  p_js_09_arrays,
  p_js_10_objects,
  p_js_11_loops,
  p_js_12_scope,
  p_js_13_null_and_undefined,
  p_js_14_strings,
  p_js_15_numbers_and_math,
  p_js_16_debugging,
  p_js_17_recursion,
  p_js_18_dates,
  p_js_19_regular_expressions,
  p_js_20_json,
  p_js_21_browser_apis_overview,
  p_js_22_dom,
  p_js_23_events,
  p_js_24_http_basics,
  p_js_26_promises,
  p_js_28_fetch_api,
  p_js_30_consuming_web_apis,
  p_js_25_storage_api,
  p_js_27_async_and_await,
  p_js_29_timing_functions,
  p_css_24_heuristic_evaluation,
  p_css_01_basics,
  p_css_03_cascade_and_specificity,
  p_css_05_box_model,
  p_css_07_colors,
];

const templates = [...pro1Templates, ...web1Templates];

/** Every note pool, with the template families that also draw from its note. */
export const allPools = registeredPools.map((pool) => {
  const generatorIds = templates.filter(({ noteId, retired }) => !retired && noteId === pool.noteId).map(({ id }) => id);
  return generatorIds.length > 0 ? { ...pool, generatorIds } : pool;
});

export const poolQuestionsFor = (courseId: string) =>
  allPools.flatMap((pool) => pool.questions).filter((question) => question.courseId === courseId);
