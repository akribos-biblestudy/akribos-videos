// Flutter widget tests hosted by capture-mobile.py in an isolated app copy.
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:akribos_app/core/api_client.dart';
import 'package:akribos_app/features/reader/reader_local_store.dart';
import 'package:akribos_app/features/reader/reader_state.dart';
import 'package:akribos_app/features/reader/reading_location_label.dart';
import 'package:akribos_app/features/reader/verse_text.dart';
import 'package:akribos_app/main.dart';
import 'package:akribos_app/widgets/floating_navigation.dart';
import 'package:cookie_jar/cookie_jar.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

Json _read(String path) => asMap(jsonDecode(File(path).readAsStringSync()));

const _user = {'id': 'tutorial'};
const _yellow = {'id': 'yellow', 'name': 'Verheißung', 'color': '#facc15'};

int completed = 0;

/// Finite public chapters, no network, accounts or real credentials.
class _DemoApi extends AppApi {
  _DemoApi(String topic, {bool highlight = false})
    : super(server: 'https://example.test', cookies: CookieJar()) {
    final (book, chapter, verse, title) = switch (topic) {
      'psalm' => (19, 118, null, 'Psalmen 118'),
      'kings' => (11, 8, 62, '1. Könige 8'),
      'john5' => (43, 5, null, 'Johannes 5'),
      'john6' => (43, 6, null, 'Johannes 6'),
      'john' => (43, 3, 16, 'Johannes 3'),
      _ => throw ArgumentError(topic),
    };
    final reference = {'book': book, 'chapter': chapter, 'verse': ?verse};
    final bibles = [
      for (final (id, name, abbreviation) in const [
        ('ELB1905STR', 'Elberfelder 1905', 'ELB'),
        ('LUTH1912', 'Luther 1912', 'LUT'),
      ])
        {
          'id': id,
          'name': topic == 'john5' || topic == 'john6'
              ? 'Elberfelder 1932'
              : name,
          'kind': 'bible',
          'tabTitle': abbreviation,
          'abbrev': abbreviation,
          'selectionTitle': '$name ($abbreviation)',
          'language': 'de',
          'direction': 'ltr',
          'hasStrongs': id == 'ELB1905STR',
        },
    ];
    final resources = [bibles.first, if (topic == 'psalm') bibles.last];
    final tiles = [
      for (final (i, resource) in resources.indexed)
        {
          'id': 'tile$i',
          'activeTabId': 'tab$i',
          'tabs': [
            {
              'id': 'tab$i',
              'resourceId': resource['id'],
              'linkSet': 'A',
              'reference': reference,
            },
          ],
        },
    ];
    final workspace = <String, dynamic>{
      'version': 1,
      'layout': tiles.length == 1 ? 'single' : 'columns-2',
      'focusedTileId': 'tile0',
      'layoutSizes': <String, dynamic>{},
      'tiles': tiles,
    };
    final readerState = encodeReaderState(workspace, {}, '');
    final path = readerPath(workspace, readerState);
    bootstrap = _read('test/fixtures/bootstrap.json')
      ..addAll({
        'user': _user,
        'readerResources': bibles,
        'bibles': bibles,
        'columns': resources.map((item) => item['id']).toList(),
        'workspace': workspace,
        'defaultBibleId': 'ELB1905STR',
        'previewBibleId': 'ELB1905STR',
        'readerFontScale': 100,
      });
    reader = {
      ...bootstrap,
      'reference': reference,
      'fullTitle': title,
      'readerState': readerState,
      '_path': path,
      'highlightStyles': [_yellow],
      'columns': [
        for (final (i, resource) in resources.indexed)
          {
            'index': i,
            'tileId': 'tile$i',
            'tileIndex': i,
            'activeTab': activeTab(tiles[i]),
            'resource': resource,
            'covers': true,
            'bibleCellIndex': 0,
            'initialChapter': {
              'resourceId': resource['id'],
              'reference': {'book': book, 'chapter': chapter},
              'fullTitle': title,
              'chapter': {
                'book': book,
                'chapter': chapter,
                'rows': [
                  for (final row in asMaps(
                    fixtures[i == 0 ? topic : 'psalm_luther'],
                  ))
                    {
                      'verse': row['verse'],
                      'cells': [row],
                    },
                ],
              },
              'highlights': [
                if (highlight)
                  {
                    ..._yellow,
                    'styleId': 'yellow',
                    'verse': 16,
                    'endVerse': 16,
                  },
              ],
              'referenceResources': {},
              'navigation': {},
            },
          },
      ],
    };
    final store = ReaderLocalStore(origin: origin, userId: _user['id']);
    FlutterSecureStorage.setMockInitialValues({
      store.storageKey: jsonEncode({
        'version': 1,
        'versePerLine': false,
        'path': path,
        'layoutSizes': {},
      }),
    });
  }

  final fixtures = _read('capture-mobile.json');
  late final Json reader;

  @override
  Future<Json> loadBootstrap() async => bootstrap;
  @override
  Future<Json> page(String path) async {
    final uri = Uri.parse(path);
    if (uri.path == '/notes') {
      return {
        'documents': [
          {
            'id': 'note-1',
            'kind': 'note',
            'title': 'Gott ist für mich',
            'plainText': 'Psalm 118,6: Vertrauen statt Furcht.',
          },
          {
            'id': 'note-2',
            'kind': 'note',
            'title': 'Zuflucht finden',
            'plainText': 'Gedanken zu Psalm 118,8.',
          },
        ],
        'filters': {'kind': 'note', 'passage': uri.queryParameters['passage']},
        'bibles': bootstrap['bibles'],
      };
    }
    if (uri.path == '/account') return bootstrap;
    return asMap(jsonDecode(jsonEncode(reader)));
  }

  @override
  Future<dynamic> get(String path) async {
    if (path.endsWith('/navigation')) {
      return {
        'books': [
          for (final book in asMaps(bootstrap['books']))
            {
              'book': book['id'],
              'chapters': List.generate(asInt(book['chapters']), (i) => i + 1),
            },
        ],
      };
    }
    if (path.startsWith('/api/reader/search')) return fixtures['search'];
    if (path.startsWith('/api/strong/G25')) return fixtures['strong'];
    return {};
  }

  @override
  Future<dynamic> send(String method, String path, {dynamic data}) async {
    if (path == '/api/reading-plans') {
      return {
        'owner': data['owner'],
        'through': data['after'],
        'revision': 1,
        'library': {
          'active': completed > 0 ? 'demo123' : null,
          'plans': [
            if (completed > 0)
              {
                'id': 'demo123',
                'name': 'Johannes in zwei Wochen',
                'from': 997,
                'to': 1017,
                'amount': 2,
                'unit': 'Wochen',
                'weighted': true,
                'start': '2026-12-14',
                'weekdays': [1, 3, 5],
                'done': [for (int i = 0; i < completed; i++) i],
                'completedAt': {
                  '0': '2026-12-14T07:12:00Z',
                  if (completed == 3) '1': '2026-12-16T07:48:00Z',
                  if (completed == 3) '2': '2026-12-19T09:12:00Z',
                },
                'selected': completed,
              },
          ],
        },
      };
    }
    return {'saved': true};
  }

  @override
  Future<ApiResult> action(String path, String action, Json fields) async =>
      ApiResult(type: 'success', status: 200, data: reader);
}

Future<void> _fonts() async {
  final reading = FontLoader('AkribosText');
  for (final cut in [
    'regular',
    'italic',
    'semibold',
    'semibold-italic',
    'bold',
    'bold-italic',
  ]) {
    reading.addFont(rootBundle.load('assets/fonts/akribos-text-$cut.ttf'));
  }
  final controls = FontLoader('Roboto');
  for (final weight in ['Regular', 'Medium']) {
    controls.addFont(
      File('Roboto-$weight.ttf').readAsBytes().then(ByteData.sublistView),
    );
  }
  final icons = FontLoader('MaterialIcons')
    ..addFont(rootBundle.load('fonts/MaterialIcons-Regular.otf'));
  await Future.wait([reading.load(), controls.load(), icons.load()]);
}

void main() {
  testWidgets('Akribos app shots, episodes 01, 17, 18, 20 and 21', (tester) async {
    await tester.runAsync(_fonts);
    late GlobalKey boundary;
    late double pixelRatio;
    Future<void> start(
      String topic,
      Size size, {
      double scale = 2,
      bool dark = false,
      bool highlight = false,
    }) async {
      await tester.pumpWidget(const SizedBox.shrink());
      SharedPreferences.setMockInitialValues({
        'theme': dark ? 'dark' : 'light',
      });
      tester.view.physicalSize = size;
      tester.view.devicePixelRatio = 1;
      pixelRatio = scale;
      final api = _DemoApi(topic, highlight: highlight);
      addTearDown(api.dispose);
      boundary = GlobalKey();
      await tester.pumpWidget(
        RepaintBoundary(
          key: boundary,
          child: AkribosApp(api: api, enableLinks: false),
        ),
      );
      await tester.pumpAndSettle();
      await tester.runAsync(
        () => precacheImage(
          const AssetImage('assets/brand/wordmark.png'),
          tester.element(find.byType(Scaffold).first),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(VerseText), findsWidgets);
    }

    Future<void> capture(String name, [Finder? target]) async {
      expect(tester.takeException(), isNull);
      if (target != null) {
        debugPrint('$name: ${tester.getCenter(target) * pixelRatio}');
      }
      await tester.runAsync(() async {
        final render =
            boundary.currentContext!.findRenderObject()!
                as RenderRepaintBoundary;
        final img = await render.toImage(pixelRatio: pixelRatio);
        final data = await img.toByteData(format: ui.ImageByteFormat.png);
        await File('$name.png').writeAsBytes(data!.buffer.asUint8List());
        img.dispose();
      });
    }

    Future<void> tap(Finder finder) async {
      await tester.tap(finder);
      await tester.pumpAndSettle();
    }

    Future<void> nav(String label) => tap(
      find.descendant(
        of: find.byType(FloatingNavigationBar),
        matching: find.text(label),
      ),
    );
    Future<void> closeSheet() async {
      await tester.binding.handlePopRoute();
      await tester.pumpAndSettle();
    }

    await start('kings', const Size(400, 892.5), scale: 3.2, dark: true);
    await capture('01-15-android-app-lesen');

    const phone = Size(414, 850);
    await start('psalm', phone);
    final location = find.byType(ReadingLocationLabel).hitTestable().first;
    await capture('17-01-lesen', location);
    await tap(location);
    await capture(
      '17-02-buch-und-kapitel',
      find.byKey(const ValueKey('passage-chapter-118')),
    );
    await closeSheet();
    await tester.dragFrom(const Offset(360, 390), const Offset(-300, 0));
    await tester.pumpAndSettle();
    expect(find.textContaining('LUT ·'), findsWidgets);
    await nav('Tabs');
    await capture('17-03-tabs');
    await closeSheet();
    await tester.dragFrom(const Offset(40, 390), const Offset(300, 0));
    await tester.pumpAndSettle();
    expect(find.textContaining('ELB ·'), findsWidgets);
    await nav('Suchen');
    await tester.enterText(find.byType(TextField).first, 'Liebe');
    await tester.testTextInput.receiveAction(TextInputAction.search);
    await tester.pumpAndSettle();
    expect(find.textContaining('Treffer'), findsWidgets);
    await capture('17-04-suchen');

    await start('john', phone);
    final paragraph = tester
        .stateList<VerseTextState>(find.byType(VerseText))
        .map((state) => state.paragraph!)
        .firstWhere((p) => p.text.toPlainText().contains('geliebt'));
    final offset = paragraph.text
        .toPlainText(includeSemanticsLabels: false)
        .indexOf('geliebt');
    final box = paragraph
        .getBoxesForSelection(
          TextSelection(baseOffset: offset, extentOffset: offset + 7),
        )
        .first;
    await tester.tapAt(paragraph.localToGlobal(box.toRect().center));
    await tester.pumpAndSettle();
    expect(find.text('Lexikon · G25'), findsOneWidget);
    await capture('17-05-wortstudie');

    await start('psalm', phone);
    await nav('Notizen');
    await capture(
      '17-06-notizen',
      find.byKey(const ValueKey('notes-current-chapter')),
    );

    await tap(find.byTooltip('Filtern'));
    await capture('17-07-filter', find.text('Aktuelles Kapitel').last);
    await closeSheet();

    await start('john', const Size(660, 900), highlight: true);
    await capture('18-01-lesen-hell');
    await nav('Mehr');
    await capture('18-02-mehr', find.text('Einstellungen'));
    await tap(find.text('Einstellungen'));
    await capture('18-03-darstellung', find.text('E-Ink-Modus'));
    await tap(find.text('E-Ink-Modus'));
    expect(find.text('Schwarzweiß'), findsOneWidget);
    await capture('18-04-eink-aktiv');
    await nav('Lesen');
    await capture('18-05-lesen-eink');
    await nav('Tabs');
    await capture('18-06-leseschrift', find.byTooltip('Schrift vergrößern'));
    await closeSheet();
    await nav('Mehr');
    if (find.text('Versweise').evaluate().isEmpty)
      await tap(find.text('Einstellungen'));
    expect(find.text('Versweise'), findsOneWidget);
    await tester.dragFrom(const Offset(275, 555), const Offset(0, -72));
    await tester.pumpAndSettle();
    await capture('18-07-textdarstellung');

    completed = 1;
    await start('psalm', phone);
    await nav('Mehr');
    await capture('20-03-mehr', find.text('Lesepläne'));
    await tap(find.text('Lesepläne'));
    await capture('20-04-plaene', find.text('Johannes in zwei Wochen'));
    await tap(find.text('Johannes in zwei Wochen'));
    expect(find.text('Joh 5–6'), findsWidgets);
    await capture('20-05-abschnitte', find.text('Im Reader lesen'));
    await start('john5', phone);
    await capture('20-06-johannes', find.text('Details'));
    await tap(find.text('Details'));
    await capture('20-07-details', find.text('Joh 6 lesen'));
    await start('john6', phone);
    await tap(find.text('Details'));
    await capture('20-08-gelesen', find.text('Als gelesen markieren'));
    completed = 3;
    await start('psalm', phone);
    await nav('Mehr');
    await tap(find.text('Lesepläne'));
    await tap(find.text('Johannes in zwei Wochen'));
    await tap(find.text('Verlauf'));
    await capture('21-09-verlauf');
    await tester.pumpWidget(const SizedBox.shrink());
  });
}
